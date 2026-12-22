var t,e,o,n,i,a,r,s,l,c,u,d,h,p,m,f,_,g,v,y,b,w,k,C,$,E,x,A,S,T,z,M,I,P,j,N,O,B,D,H,L,R,U,V,F,K,G,q,Y,W,X,Z,J,Q,tt,et,ot,nt,it,at,rt,st,lt,ct,ut,dt,ht,pt,mt,ft,_t=Object.create,gt=Object.defineProperty,vt=Object.getOwnPropertyDescriptor,yt=Object.getOwnPropertyNames,bt=Object.getPrototypeOf,wt=Object.prototype.hasOwnProperty,kt=(t,e)=>()=>(t&&(e=t(t=0)),e),Ct=(t,e)=>()=>(e||(t((e={exports:{}}).exports,e),t=null),e.exports),$t=(t,e)=>{let o={};for(var n in t)gt(o,n,{get:t[n],enumerable:!0});return e||gt(o,Symbol.toStringTag,{value:"Module"}),o},Et=(t,e,o)=>(o=null!=t?_t(bt(t)):{},((t,e,o,n)=>{if(e&&"object"==typeof e||"function"==typeof e)for(var i,a=yt(e),r=0,s=a.length;r<s;r++)i=a[r],wt.call(t,i)||i===o||gt(t,i,{get:(t=>e[t]).bind(null,i),enumerable:!(n=vt(e,i))||n.enumerable});return t})(!e&&t&&t.__esModule?o:gt(o,"default",{value:t,enumerable:!0}),t)),xt=/* @__PURE__ */(t=>"undefined"!=typeof require?require:"undefined"!=typeof Proxy?new Proxy(t,{get:(t,e)=>("undefined"!=typeof require?require:t)[e]}):t)(function(t){if("undefined"!=typeof require)return require.apply(this,arguments);throw Error('Calling `require` for "'+t+"\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.")}),At=kt(()=>{t="5.5.0",e={type:"git",url:"https://github.com/piitaya/lovelace-mushroom"}}),St=kt(()=>{o=globalThis,n=o.ShadowRoot&&(void 0===o.ShadyCSS||o.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),a=/* @__PURE__ */new WeakMap,r=class{constructor(t,e,o){if(this._$cssResult$=!0,o!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(n&&void 0===t){const o=void 0!==e&&1===e.length;o&&(t=a.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),o&&a.set(e,t))}return t}toString(){return this.cssText}},s=t=>new r("string"==typeof t?t:t+"",void 0,i),l=(t,...e)=>new r(1===t.length?t[0]:e.reduce((e,o,n)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+t[n+1],t[0]),t,i),c=(t,e)=>{if(n)t.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const n of e){const e=document.createElement("style"),i=o.litNonce;void 0!==i&&e.setAttribute("nonce",i),e.textContent=n.cssText,t.appendChild(e)}},u=n?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const o of t.cssRules)e+=o.cssText;return s(e)})(t):t}),Tt=kt(()=>{St(),({is:f,defineProperty:_,getOwnPropertyDescriptor:g,getOwnPropertyNames:v,getOwnPropertySymbols:y,getPrototypeOf:b}=Object),w=globalThis,k=w.trustedTypes,C=k?k.emptyScript:"",$=w.reactiveElementPolyfillSupport,E=(t,e)=>t,x={toAttribute(t,e){switch(e){case Boolean:t=t?C:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let o=t;switch(e){case Boolean:o=null!==t;break;case Number:o=null===t?null:Number(t);break;case Object:case Array:try{o=JSON.parse(t)}catch(t){o=null}}return o}},A=(t,e)=>!f(t,e),S={attribute:!0,type:String,converter:x,reflect:!1,useDefault:!1,hasChanged:A},null!==(h=(d=Symbol).metadata)&&void 0!==h||(d.metadata=Symbol("metadata")),null!==(p=w.litPropertyMetadata)&&void 0!==p||(w.litPropertyMetadata=/* @__PURE__ */new WeakMap),T=class extends HTMLElement{static addInitializer(t){var e;this._$Ei(),(null!==(e=this.l)&&void 0!==e?e:this.l=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=S){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const o=Symbol(),n=this.getPropertyDescriptor(t,o,e);void 0!==n&&_(this.prototype,t,n)}}static getPropertyDescriptor(t,e,o){var n;const{get:i,set:a}=null!==(n=g(this.prototype,t))&&void 0!==n?n:{get(){return this[e]},set(t){this[e]=t}};return{get:i,set(e){const n=null==i?void 0:i.call(this);null==a||a.call(this,e),this.requestUpdate(t,n,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){var e;return null!==(e=this.elementProperties.get(t))&&void 0!==e?e:S}static _$Ei(){if(this.hasOwnProperty(E("elementProperties")))return;const t=b(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(E("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(E("properties"))){const t=this.properties,e=[...v(t),...y(t)];for(const o of e)this.createProperty(o,t[o])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,o]of e)this.elementProperties.set(t,o)}this._$Eh=/* @__PURE__ */new Map;for(const[e,o]of this.elementProperties){const t=this._$Eu(e,o);void 0!==t&&this._$Eh.set(t,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const o=new Set(t.flat(1/0).reverse());for(const t of o)e.unshift(u(t))}else void 0!==t&&e.push(u(t));return e}static _$Eu(t,e){const o=e.attribute;return!1===o?void 0:"string"==typeof o?o:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){var t;this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=/* @__PURE__ */new Map,this._$E_(),this.requestUpdate(),null===(t=this.constructor.l)||void 0===t||t.forEach(t=>t(this))}addController(t){var e,o;(null!==(e=this._$EO)&&void 0!==e?e:this._$EO=/* @__PURE__ */new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&(null===(o=t.hostConnected)||void 0===o||o.call(t))}removeController(t){var e;null===(e=this._$EO)||void 0===e||e.delete(t)}_$E_(){const t=/* @__PURE__ */new Map,e=this.constructor.elementProperties;for(const o of e.keys())this.hasOwnProperty(o)&&(t.set(o,this[o]),delete this[o]);t.size>0&&(this._$Ep=t)}createRenderRoot(){var t;const e=null!==(t=this.shadowRoot)&&void 0!==t?t:this.attachShadow(this.constructor.shadowRootOptions);return c(e,this.constructor.elementStyles),e}connectedCallback(){var t,e;null!==(t=this.renderRoot)&&void 0!==t||(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),null===(e=this._$EO)||void 0===e||e.forEach(t=>{var e;return null===(e=t.hostConnected)||void 0===e?void 0:e.call(t)})}enableUpdating(t){}disconnectedCallback(){var t;null===(t=this._$EO)||void 0===t||t.forEach(t=>{var e;return null===(e=t.hostDisconnected)||void 0===e?void 0:e.call(t)})}attributeChangedCallback(t,e,o){this._$AK(t,o)}_$ET(t,e){const o=this.constructor.elementProperties.get(t),n=this.constructor._$Eu(t,o);if(void 0!==n&&!0===o.reflect){var i;const a=(void 0!==(null===(i=o.converter)||void 0===i?void 0:i.toAttribute)?o.converter:x).toAttribute(e,o.type);this._$Em=t,null==a?this.removeAttribute(n):this.setAttribute(n,a),this._$Em=null}}_$AK(t,e){const o=this.constructor,n=o._$Eh.get(t);if(void 0!==n&&this._$Em!==n){var i,a,r;const t=o.getPropertyOptions(n),s="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==(null===(i=t.converter)||void 0===i?void 0:i.fromAttribute)?t.converter:x;this._$Em=n;const l=s.fromAttribute(e,t.type);this[n]=null!==(a=null!=l?l:null===(r=this._$Ej)||void 0===r?void 0:r.get(n))&&void 0!==a?a:l,this._$Em=null}}requestUpdate(t,e,o){if(void 0!==t){var n,i,a;const r=this.constructor,s=this[t];if(null!==(n=o)&&void 0!==n||(o=r.getPropertyOptions(t)),!((null!==(i=o.hasChanged)&&void 0!==i?i:A)(s,e)||o.useDefault&&o.reflect&&s===(null===(a=this._$Ej)||void 0===a?void 0:a.get(t))&&!this.hasAttribute(r._$Eu(t,o))))return;this.C(t,e,o)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:o,reflect:n,wrapped:i},a){var r,s,l;o&&!(null!==(r=this._$Ej)&&void 0!==r?r:this._$Ej=/* @__PURE__ */new Map).has(t)&&(this._$Ej.set(t,null!==(s=null!=a?a:e)&&void 0!==s?s:this[t]),!0!==i||void 0!==a)||(this._$AL.has(t)||(this.hasUpdated||o||(e=void 0),this._$AL.set(t,e)),!0===n&&this._$Em!==t&&(null!==(l=this._$Eq)&&void 0!==l?l:this._$Eq=/* @__PURE__ */new Set).add(t))}async _$EP(){var t=this;t.isUpdatePending=!0;try{await t._$ES}catch(e){Promise.reject(e)}const e=t.scheduleUpdate();return null!=e&&await e,!t.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){var t;if(null!==(t=this.renderRoot)&&void 0!==t||(this.renderRoot=this.createRenderRoot()),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,o]of e){const{wrapped:e}=o,n=this[t];!0!==e||this._$AL.has(t)||void 0===n||this.C(t,void 0,o,n)}}let e=!1;const o=this._$AL;try{var n;e=this.shouldUpdate(o),e?(this.willUpdate(o),null===(n=this._$EO)||void 0===n||n.forEach(t=>{var e;return null===(e=t.hostUpdate)||void 0===e?void 0:e.call(t)}),this.update(o)):this._$EM()}catch(o){throw e=!1,this._$EM(),o}e&&this._$AE(o)}willUpdate(t){}_$AE(t){var e;null===(e=this._$EO)||void 0===e||e.forEach(t=>{var e;return null===(e=t.hostUpdated)||void 0===e?void 0:e.call(t)}),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=/* @__PURE__ */new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&(this._$Eq=this._$Eq.forEach(t=>this._$ET(t,this[t]))),this._$EM()}updated(t){}firstUpdated(t){}},T.elementStyles=[],T.shadowRootOptions={mode:"open"},T[E("elementProperties")]=/* @__PURE__ */new Map,T[E("finalized")]=/* @__PURE__ */new Map,null==$||$({ReactiveElement:T}),(null!==(m=w.reactiveElementVersions)&&void 0!==m?m:w.reactiveElementVersions=[]).push("2.1.1")});function zt(t,e){if(!R(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==P?P.createHTML(e):e}function Mt(t,e,o=t,n){var i,a,r;if(e===tt)return e;let s=void 0!==n?null===(i=o._$Co)||void 0===i?void 0:i[n]:o._$Cl;const l=L(e)?void 0:e._$litDirective$;return(null==s?void 0:s.constructor)!==l&&(null==s||null===(a=s._$AO)||void 0===a||a.call(s,!1),void 0===l?s=void 0:(s=new l(t),s._$AT(t,o,n)),void 0!==n?(null!==(r=o._$Co)&&void 0!==r?r:o._$Co=[])[n]=s:o._$Cl=s),void 0!==s&&(e=Mt(t,s._$AS(t,e.values),s,n)),e}var It,Pt,jt,Nt,Ot,Bt,Dt,Ht,Lt=kt(()=>{M=globalThis,I=M.trustedTypes,P=I?I.createPolicy("lit-html",{createHTML:t=>t}):void 0,j="$lit$",N=`lit$${Math.random().toFixed(9).slice(2)}$`,B=`<${O="?"+N}>`,D=document,H=()=>D.createComment(""),L=t=>null===t||"object"!=typeof t&&"function"!=typeof t,R=Array.isArray,U=t=>R(t)||"function"==typeof(null==t?void 0:t[Symbol.iterator]),V="[ \t\n\f\r]",F=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,K=/-->/g,G=/>/g,q=RegExp(`>|${V}(?:([^\\s"'>=/]+)(${V}*=${V}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),Y=/'/g,W=/"/g,X=/^(?:script|style|textarea|title)$/i,Z=t=>(e,...o)=>({_$litType$:t,strings:e,values:o}),J=Z(1),Q=Z(2),Z(3),tt=Symbol.for("lit-noChange"),et=Symbol.for("lit-nothing"),ot=/* @__PURE__ */new WeakMap,nt=D.createTreeWalker(D,129),it=(t,e)=>{const o=t.length-1,n=[];let i,a=2===e?"<svg>":3===e?"<math>":"",r=F;for(let l=0;l<o;l++){var s;const e=t[l];let o,c,u=-1,d=0;for(;d<e.length&&(r.lastIndex=d,c=r.exec(e),null!==c);)d=r.lastIndex,r===F?"!--"===c[1]?r=K:void 0!==c[1]?r=G:void 0!==c[2]?(X.test(c[2])&&(i=RegExp("</"+c[2],"g")),r=q):void 0!==c[3]&&(r=q):r===q?">"===c[0]?(r=null!==(s=i)&&void 0!==s?s:F,u=-1):void 0===c[1]?u=-2:(u=r.lastIndex-c[2].length,o=c[1],r=void 0===c[3]?q:'"'===c[3]?W:Y):r===W||r===Y?r=q:r===K||r===G?r=F:(r=q,i=void 0);const h=r===q&&t[l+1].startsWith("/>")?" ":"";a+=r===F?e+B:u>=0?(n.push(o),e.slice(0,u)+j+e.slice(u)+N+h):e+N+(-2===u?l:h)}return[zt(t,a+(t[o]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),n]},at=class t{constructor({strings:e,_$litType$:o},n){let i;this.parts=[];let a=0,r=0;const s=e.length-1,l=this.parts,[c,u]=it(e,o);if(this.el=t.createElement(c,n),nt.currentNode=this.el.content,2===o||3===o){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(i=nt.nextNode())&&l.length<s;){if(1===i.nodeType){if(i.hasAttributes())for(const t of i.getAttributeNames())if(t.endsWith(j)){const e=u[r++],o=i.getAttribute(t).split(N),n=/([.?@])?(.*)/.exec(e);l.push({type:1,index:a,name:n[2],strings:o,ctor:"."===n[1]?ct:"?"===n[1]?ut:"@"===n[1]?dt:lt}),i.removeAttribute(t)}else t.startsWith(N)&&(l.push({type:6,index:a}),i.removeAttribute(t));if(X.test(i.tagName)){const t=i.textContent.split(N),e=t.length-1;if(e>0){i.textContent=I?I.emptyScript:"";for(let o=0;o<e;o++)i.append(t[o],H()),nt.nextNode(),l.push({type:2,index:++a});i.append(t[e],H())}}}else if(8===i.nodeType)if(i.data===O)l.push({type:2,index:a});else{let t=-1;for(;-1!==(t=i.data.indexOf(N,t+1));)l.push({type:7,index:a}),t+=N.length-1}a++}}static createElement(t,e){const o=D.createElement("template");return o.innerHTML=t,o}},rt=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){var e;const{el:{content:o},parts:n}=this._$AD,i=(null!==(e=null==t?void 0:t.creationScope)&&void 0!==e?e:D).importNode(o,!0);nt.currentNode=i;let a=nt.nextNode(),r=0,s=0,l=n[0];for(;void 0!==l;){if(r===l.index){let e;2===l.type?e=new st(a,a.nextSibling,this,t):1===l.type?e=new l.ctor(a,l.name,l.strings,this,t):6===l.type&&(e=new ht(a,this,t)),this._$AV.push(e),l=n[++s]}r!==(null==l?void 0:l.index)&&(a=nt.nextNode(),r++)}return nt.currentNode=D,i}p(t){let e=0;for(const o of this._$AV)void 0!==o&&(void 0!==o.strings?(o._$AI(t,o,e),e+=o.strings.length-2):o._$AI(t[e])),e++}},st=class t{get _$AU(){var t,e;return null!==(t=null===(e=this._$AM)||void 0===e?void 0:e._$AU)&&void 0!==t?t:this._$Cv}constructor(t,e,o,n){var i;this.type=2,this._$AH=et,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=o,this.options=n,this._$Cv=null===(i=null==n?void 0:n.isConnected)||void 0===i||i}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===(null==t?void 0:t.nodeType)&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Mt(this,t,e),L(t)?t===et||null==t||""===t?(this._$AH!==et&&this._$AR(),this._$AH=et):t!==this._$AH&&t!==tt&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):U(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==et&&L(this._$AH)?this._$AA.nextSibling.data=t:this.T(D.createTextNode(t)),this._$AH=t}$(t){var e;const{values:o,_$litType$:n}=t,i="number"==typeof n?this._$AC(t):(void 0===n.el&&(n.el=at.createElement(zt(n.h,n.h[0]),this.options)),n);if((null===(e=this._$AH)||void 0===e?void 0:e._$AD)===i)this._$AH.p(o);else{const t=new rt(i,this),e=t.u(this.options);t.p(o),this.T(e),this._$AH=t}}_$AC(t){let e=ot.get(t.strings);return void 0===e&&ot.set(t.strings,e=new at(t)),e}k(e){R(this._$AH)||(this._$AH=[],this._$AR());const o=this._$AH;let n,i=0;for(const a of e)i===o.length?o.push(n=new t(this.O(H()),this.O(H()),this,this.options)):n=o[i],n._$AI(a),i++;i<o.length&&(this._$AR(n&&n._$AB.nextSibling,i),o.length=i)}_$AR(t=this._$AA.nextSibling,e){var o;for(null===(o=this._$AP)||void 0===o||o.call(this,!1,!0,e);t!==this._$AB;){const e=t.nextSibling;t.remove(),t=e}}setConnected(t){var e;void 0===this._$AM&&(this._$Cv=t,null===(e=this._$AP)||void 0===e||e.call(this,t))}},lt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,o,n,i){this.type=1,this._$AH=et,this._$AN=void 0,this.element=t,this.name=e,this._$AM=n,this.options=i,o.length>2||""!==o[0]||""!==o[1]?(this._$AH=Array(o.length-1).fill(/* @__PURE__ */new String),this.strings=o):this._$AH=et}_$AI(t,e=this,o,n){const i=this.strings;let a=!1;if(void 0===i)t=Mt(this,t,e,0),a=!L(t)||t!==this._$AH&&t!==tt,a&&(this._$AH=t);else{var r;const n=t;let s,l;for(t=i[0],s=0;s<i.length-1;s++)l=Mt(this,n[o+s],e,s),l===tt&&(l=this._$AH[s]),a||(a=!L(l)||l!==this._$AH[s]),l===et?t=et:t!==et&&(t+=(null!==(r=l)&&void 0!==r?r:"")+i[s+1]),this._$AH[s]=l}a&&!n&&this.j(t)}j(t){t===et?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,null!=t?t:"")}},ct=class extends lt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===et?void 0:t}},ut=class extends lt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==et)}},dt=class extends lt{constructor(t,e,o,n,i){super(t,e,o,n,i),this.type=5}_$AI(t,e=this){var o;if((t=null!==(o=Mt(this,t,e,0))&&void 0!==o?o:et)===tt)return;const n=this._$AH,i=t===et&&n!==et||t.capture!==n.capture||t.once!==n.once||t.passive!==n.passive,a=t!==et&&(n===et||i);i&&this.element.removeEventListener(this.name,this,n),a&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){var e,o;"function"==typeof this._$AH?this._$AH.call(null!==(e=null===(o=this.options)||void 0===o?void 0:o.host)&&void 0!==e?e:this.element,t):this._$AH.handleEvent(t)}},ht=class{constructor(t,e,o){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(t){Mt(this,t)}},pt={M:j,P:N,A:O,C:1,L:it,R:rt,D:U,V:Mt,I:st,H:lt,N:ut,U:dt,B:ct,F:ht},null==(mt=M.litHtmlPolyfillSupport)||mt(at,st),(null!==(z=M.litHtmlVersions)&&void 0!==z?z:M.litHtmlVersions=[]).push("3.3.1"),ft=(t,e,o)=>{var n;const i=null!==(n=null==o?void 0:o.renderBefore)&&void 0!==n?n:e;let a=i._$litPart$;if(void 0===a){var r;const t=null!==(r=null==o?void 0:o.renderBefore)&&void 0!==r?r:null;i._$litPart$=a=new st(e.insertBefore(H(),t),t,void 0,null!=o?o:{})}return a._$AI(t),a}}),Rt=kt(()=>{Tt(),Tt(),Lt(),Lt(),jt=globalThis,Nt=class extends T{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var t,e;const o=super.createRenderRoot();return null!==(e=(t=this.renderOptions).renderBefore)&&void 0!==e||(t.renderBefore=o.firstChild),o}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=ft(e,this.renderRoot,this.renderOptions)}connectedCallback(){var t;super.connectedCallback(),null===(t=this._$Do)||void 0===t||t.setConnected(!0)}disconnectedCallback(){var t;super.disconnectedCallback(),null===(t=this._$Do)||void 0===t||t.setConnected(!1)}render(){return tt}},Nt._$litElement$=!0,Nt.finalized=!0,null===(It=jt.litElementHydrateSupport)||void 0===It||It.call(jt,{LitElement:Nt}),null==(Ot=jt.litElementPolyfillSupport)||Ot({LitElement:Nt}),(null!==(Pt=jt.litElementVersions)&&void 0!==Pt?Pt:jt.litElementVersions=[]).push("4.2.1")}),Ut=kt(()=>{}),Vt=kt(()=>{Tt(),Lt(),Rt(),Ut()}),Ft=kt(()=>{Bt=t=>(e,o)=>{void 0!==o?o.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)}});function Kt(t){return(e,o)=>"object"==typeof o?Ht(t,e,o):((t,e,o)=>{const n=e.hasOwnProperty(o);return e.constructor.createProperty(o,t),n?Object.getOwnPropertyDescriptor(e,o):void 0})(t,e,o)}var Gt=kt(()=>{Tt(),Dt={attribute:!0,type:String,converter:x,reflect:!1,hasChanged:A},Ht=(t=Dt,e,o)=>{const{kind:n,metadata:i}=o;let a=globalThis.litPropertyMetadata.get(i);if(void 0===a&&globalThis.litPropertyMetadata.set(i,a=/* @__PURE__ */new Map),"setter"===n&&((t=Object.create(t)).wrapped=!0),a.set(o.name,t),"accessor"===n){const{name:n}=o;return{set(o){const i=e.get.call(this);e.set.call(this,o),this.requestUpdate(n,i,t)},init(e){return void 0!==e&&this.C(n,void 0,t,e),e}}}if("setter"===n){const{name:n}=o;return function(o){const i=this[n];e.call(this,o),this.requestUpdate(n,i,t)}}throw Error("Unsupported decorator location: "+n)}});function qt(t){return qt="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},qt(t)}var Yt=kt(()=>{});var Wt=kt(()=>{Yt()});function Xt(t){var e=function(t,e){if("object"!=qt(t)||!t)return t;var o=t[Symbol.toPrimitive];if(void 0!==o){var n=o.call(t,e||"default");if("object"!=qt(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===e?String:Number)(t)}(t,"string");return"symbol"==qt(e)?e:e+""}var Zt=kt(()=>{Yt(),Wt()});function Jt(t,e,o){return(e=Xt(e))in t?Object.defineProperty(t,e,{value:o,enumerable:!0,configurable:!0,writable:!0}):t[e]=o,t}var Qt=kt(()=>{Zt()});function te(t,e){var o=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);e&&(n=n.filter(function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable})),o.push.apply(o,n)}return o}function ee(t){for(var e=1;e<arguments.length;e++){var o=null!=arguments[e]?arguments[e]:{};e%2?te(Object(o),!0).forEach(function(e){Jt(t,e,o[e])}):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(o)):te(Object(o)).forEach(function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(o,e))})}return t}var oe=kt(()=>{Qt()});function ne(t){return Kt(ee(ee({},t),{},{state:!0,attribute:!1}))}var ie,ae=kt(()=>{Gt(),oe()}),re=kt(()=>{}),se=kt(()=>{ie=(t,e,o)=>(o.configurable=!0,o.enumerable=!0,Reflect.decorate&&"object"!=typeof e&&Object.defineProperty(t,e,o),o)});function le(t,e){return(o,n,i)=>{const a=e=>{var o,n;return null!==(o=null===(n=e.renderRoot)||void 0===n?void 0:n.querySelector(t))&&void 0!==o?o:null};if(e){const{get:t,set:e}="object"==typeof n?o:null!=i?i:(()=>{const t=Symbol();return{get(){return this[t]},set(e){this[t]=e}}})();return ie(o,n,{get(){let o=t.call(this);return void 0===o&&(o=a(this),(null!==o||this.hasUpdated)&&e.call(this,o)),o}})}return ie(o,n,{get(){return a(this)}})}}var ce,ue,de,he,pe,me,fe,_e,ge,ve,ye,be,we,ke,Ce,$e,Ee,xe,Ae,Se,Te,ze,Me=kt(()=>{se()}),Ie=kt(()=>{}),Pe=kt(()=>{}),je=kt(()=>{}),Ne=kt(()=>{}),Oe=kt(()=>{Ft(),Gt(),ae(),re(),Me(),Ie(),Pe(),je(),Ne()}),Be=kt(()=>{ce={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},ue=t=>(...e)=>({_$litDirective$:t,values:e}),de=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,o){this._$Ct=t,this._$AM=e,this._$Ci=o}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}}}),De=kt(()=>{Lt(),Be(),he=ue(class extends de{constructor(t){var e;if(super(t),t.type!==ce.ATTRIBUTE||"class"!==t.name||(null===(e=t.strings)||void 0===e?void 0:e.length)>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(void 0===this.st){var o;this.st=/* @__PURE__ */new Set,void 0!==t.strings&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(t=>""!==t)));for(const t in e)e[t]&&!(null===(o=this.nt)||void 0===o?void 0:o.has(t))&&this.st.add(t);return this.render(e)}const n=t.element.classList;for(const a of this.st)a in e||(n.remove(a),this.st.delete(a));for(const a in e){var i;const t=!!e[a];t===this.st.has(a)||null!==(i=this.nt)&&void 0!==i&&i.has(a)||(t?(n.add(a),this.st.add(a)):(n.remove(a),this.st.delete(a)))}return tt}})}),He=kt(()=>{De()}),Le=kt(()=>{Lt(),Be(),me=" !"+(pe="important"),fe=ue(class extends de{constructor(t){var e;if(super(t),t.type!==ce.ATTRIBUTE||"style"!==t.name||(null===(e=t.strings)||void 0===e?void 0:e.length)>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,o)=>{const n=t[o];return null==n?e:e+`${o=o.includes("-")?o:o.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${n};`},"")}update(t,[e]){const{style:o}=t.element;if(void 0===this.ft)return this.ft=new Set(Object.keys(e)),this.render(e);for(const n of this.ft)null==e[n]&&(this.ft.delete(n),n.includes("-")?o.removeProperty(n):o[n]=null);for(const n in e){const t=e[n];if(null!=t){this.ft.add(n);const e="string"==typeof t&&t.endsWith(me);n.includes("-")||e?o.setProperty(n,e?t.slice(0,-11):t,e?pe:""):o[n]=t}}return tt}})}),Re=kt(()=>{Le()}),Ue=kt(()=>{_e=new Set(["fan","input_boolean","light","switch","group","automation","humidifier","valve"])}),Ve=kt(()=>{ge=(t,e,o,n)=>{n=n||{},o=null==o?{}:o;const i=new Event(e,{bubbles:void 0===n.bubbles||n.bubbles,cancelable:Boolean(n.cancelable),composed:void 0===n.composed||n.composed});return i.detail=o,t.dispatchEvent(i),i}}),Fe=kt(()=>{0}),Ke=kt(()=>{Fe(),"ha-main-window"===window.name?window:"ha-main-window"===parent.name?parent:top}),Ge=kt(()=>{ve=t=>t.substr(0,t.indexOf("."))}),qe=kt(()=>{Ge(),ye=t=>ve(t.entity_id)}),Ye=kt(()=>{be=(t,e)=>we(t.attributes,e),we=(t,e)=>0!==(t.supported_features&e)}),We=kt(()=>{ke=(t,e,o)=>Math.min(Math.max(t,e),o),Ce=(t,e,o)=>{let n;return n=void 0!==e?Math.max(t,e):t,n=void 0!==o?Math.min(n,o):n,n}}),Xe=kt(()=>{$e=/* @__PURE__ */function(t){return t.language="language",t.system="system",t.comma_decimal="comma_decimal",t.decimal_comma="decimal_comma",t.space_comma="space_comma",t.none="none",t}({})}),Ze=kt(()=>{Ee=(t,e=2)=>Math.round(t*10**e)/10**e,xe=t=>{var e,o;const[n,i="0"]=t.toString().split("e"),a=null!==(e=null===(o=n.split(".")[1])||void 0===o?void 0:o.length)&&void 0!==e?e:0;return Math.max(0,a-Number(i))}}),Je=kt(()=>{Xe(),Ze(),oe(),Ae=t=>{switch(t.number_format){case $e.comma_decimal:return["en-US","en"];case $e.decimal_comma:return["de","es","it"];case $e.space_comma:return["fr","sv","cs"];case $e.system:return;default:return t.language}},Se=(t,e,o)=>{const n=e?Ae(e):void 0;if(Number.isNaN=Number.isNaN||function t(e){return"number"==typeof e&&t(e)},(null==e?void 0:e.number_format)!==$e.none&&!Number.isNaN(Number(t))&&Intl)try{return new Intl.NumberFormat(n,ze(t,o)).format(Number(t))}catch(i){return console.error(i),new Intl.NumberFormat(void 0,ze(t,o)).format(Number(t))}return"string"==typeof t?t:`${Ee(t,null==o?void 0:o.maximumFractionDigits).toString()}${"currency"===(null==o?void 0:o.style)?` ${o.currency}`:""}`},Te=(t,e)=>{var o;const n=null==e?void 0:e.display_precision;return null!=n?{maximumFractionDigits:n,minimumFractionDigits:n}:Number.isInteger(Number(null===(o=t.attributes)||void 0===o?void 0:o.step))&&Number.isInteger(Number(t.state))?{maximumFractionDigits:0}:null!=t.attributes.step?{maximumFractionDigits:xe(t.attributes.step)}:void 0},ze=(t,e)=>{const o=ee({maximumFractionDigits:2},e);if("string"!=typeof t)return o;if(!e||void 0===e.minimumFractionDigits&&void 0===e.maximumFractionDigits){const e=t.indexOf(".")>-1?t.split(".")[1].length:0;o.minimumFractionDigits=e,o.maximumFractionDigits=e}return o}});var Qe=kt(()=>{});var to,eo,oo,no=kt(()=>{Qe()});function io(t){return"object"==typeof t&&null!=t}function ao(t){return io(t)&&!Array.isArray(t)}function ro(t){return"symbol"==typeof t?t.toString():"string"==typeof t?JSON.stringify(t):`${t}`}function so(t,e,o,n){if(!0===t)return;!1===t?t={}:"string"==typeof t&&(t={message:t});const{path:i,branch:a}=e,{type:r}=o,{refinement:s,message:l=`Expected a value of type \`${r}\`${s?` with refinement \`${s}\``:""}, but received: \`${ro(n)}\``}=t;return ee(ee({value:n,type:r,refinement:s,key:i[i.length-1],path:i,branch:a},t),{},{message:l})}function*lo(t,e,o,n){(function(t){return io(t)&&"function"==typeof t[Symbol.iterator]})(t)||(t=[t]);for(const i of t){const t=so(i,e,o,n);t&&(yield t)}}function*co(t,e,o={}){const{path:n=[],branch:i=[t],coerce:a=!1,mask:r=!1}=o,s={path:n,branch:i,mask:r};a&&(t=e.coercer(t,s));let l="valid";for(const c of e.validator(t,s))c.explanation=o.message,l="not_valid",yield[c,void 0];for(let[c,u,d]of e.entries(t,s)){const e=co(u,d,{path:void 0===c?n:[...n,c],branch:void 0===c?i:[...i,u],coerce:a,mask:r,message:o.message});for(const o of e)o[0]?(l=null!=o[0].refinement?"not_refined":"not_valid",yield[o[0],void 0]):a&&(u=o[1],void 0===c?t=u:t instanceof Map?t.set(c,u):t instanceof Set?t.add(u):io(t)&&(void 0!==u||c in t)&&(t[c]=u))}if("not_valid"!==l)for(const c of e.refiner(t,s))c.explanation=o.message,l="not_refined",yield[c,void 0];"valid"===l&&(yield[void 0,t])}function uo(t,e,o){const n=ho(t,e,{message:o});if(n[0])throw n[0]}function ho(t,e,o={}){const n=co(t,e,o),i=function(t){const{done:e,value:o}=t.next();return e?void 0:o}(n);return i[0]?[new eo(i[0],function*(){for(const t of n)t[0]&&(yield t[0])}),void 0]:[void 0,i[1]]}function po(...t){const e="type"===t[0].type,o=t.map(t=>t.schema),n=Object.assign({},...o);return e?Eo(n):ko(n)}function mo(t,e){return new oo({type:t,schema:null,validator:e})}function fo(t){return new oo({type:"dynamic",schema:null,*entries(e,o){yield*t(e,o).entries(e,o)},validator:(e,o)=>t(e,o).validator(e,o),coercer:(e,o)=>t(e,o).coercer(e,o),refiner:(e,o)=>t(e,o).refiner(e,o)})}function _o(){return mo("any",()=>!0)}function go(t){return new oo({type:"array",schema:t,*entries(e){if(t&&Array.isArray(e))for(const[o,n]of e.entries())yield[o,n,t]},coercer:t=>Array.isArray(t)?t.slice():t,validator:t=>Array.isArray(t)||`Expected an array value, but received: ${ro(t)}`})}function vo(){return mo("boolean",t=>"boolean"==typeof t)}function yo(t){const e={},o=t.map(t=>ro(t)).join();for(const n of t)e[n]=n;return new oo({type:"enums",schema:e,validator:e=>t.includes(e)||`Expected one of \`${o}\`, but received: ${ro(e)}`})}function bo(t){const e=ro(t),o=typeof t;return new oo({type:"literal",schema:"string"===o||"number"===o||"boolean"===o?t:null,validator:o=>o===t||`Expected the literal \`${e}\`, but received: ${ro(o)}`})}function wo(){return mo("number",t=>"number"==typeof t&&!isNaN(t)||`Expected a number, but received: ${ro(t)}`)}function ko(t){const e=t?Object.keys(t):[],o=mo("never",()=>!1);return new oo({type:"object",schema:t||null,*entries(n){if(t&&io(n)){const i=new Set(Object.keys(n));for(const o of e)i.delete(o),yield[o,n[o],t[o]];for(const t of i)yield[t,n[t],o]}},validator:t=>ao(t)||`Expected an object, but received: ${ro(t)}`,coercer(e,o){if(!ao(e))return e;const n=ee({},e);if(o.mask&&t)for(const i in n)void 0===t[i]&&delete n[i];return n}})}function Co(t){return new oo(ee(ee({},t),{},{validator:(e,o)=>void 0===e||t.validator(e,o),refiner:(e,o)=>void 0===e||t.refiner(e,o)}))}function $o(){return mo("string",t=>"string"==typeof t||`Expected a string, but received: ${ro(t)}`)}function Eo(t){const e=Object.keys(t);return new oo({type:"type",schema:t,*entries(o){if(io(o))for(const n of e)yield[n,o[n],t[n]]},validator:t=>ao(t)||`Expected an object, but received: ${ro(t)}`,coercer:t=>ao(t)?ee({},t):t})}function xo(t){const e=t.map(t=>t.type).join(" | ");return new oo({type:"union",schema:null,coercer(e,o){for(const n of t){const[t,i]=n.validate(e,{coerce:!0,mask:o.mask});if(!t)return i}return e},validator(o,n){const i=[];for(const e of t){const[...t]=co(o,e,n),[a]=t;if(!a[0])return[];for(const[e]of t)e&&i.push(e)}return[`Expected the value to satisfy a union of \`${e}\`, but received: ${ro(o)}`,...i]}})}var Ao,So=kt(()=>{no(),oe(),to=["message","explanation"],eo=class extends TypeError{constructor(t,e){let o;const{message:n,explanation:i}=t,a=function(t,e){if(null==t)return{};var o,n,i=function(t,e){if(null==t)return{};var o={};for(var n in t)if({}.hasOwnProperty.call(t,n)){if(e.includes(n))continue;o[n]=t[n]}return o}(t,e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(t);for(n=0;n<a.length;n++)o=a[n],e.includes(o)||{}.propertyIsEnumerable.call(t,o)&&(i[o]=t[o])}return i}(t,to),{path:r}=t,s=0===r.length?n:`At path: ${r.join(".")} -- ${n}`;super(null!=i?i:s),null!=i&&(this.cause=s),Object.assign(this,a),this.name=this.constructor.name,this.failures=()=>{var n;return null!==(n=o)&&void 0!==n?n:o=[t,...e()]}}},oo=class{constructor(t){const{type:e,schema:o,validator:n,refiner:i,coercer:a=t=>t,entries:r=function*(){}}=t;this.type=e,this.schema=o,this.entries=r,this.coercer=a,this.validator=n?(t,e)=>lo(n(t,e),e,this,t):()=>[],this.refiner=i?(t,e)=>lo(i(t,e),e,this,t):()=>[]}assert(t,e){return uo(t,this,e)}create(t,e){return function(t,e,o){const n=ho(t,e,{coerce:!0,message:o});if(n[0])throw n[0];return n[1]}(t,this,e)}is(t){return function(t,e){return!ho(t,e)[0]}(t,this)}mask(t,e){return function(t,e,o){const n=ho(t,e,{coerce:!0,mask:!0,message:o});if(n[0])throw n[0];return n[1]}(t,this,e)}validate(t,e={}){return ho(t,this,e)}}}),To=kt(()=>{So(),Ao=(t,e)=>{if(!(e instanceof eo))return{warnings:[e.message],errors:void 0};const o=[],n=[];for(const i of e.failures())if(void 0===i.value)o.push(t.localize("ui.errors.config.key_missing","key",i.path.join(".")));else if("never"===i.type)n.push(t.localize("ui.errors.config.key_not_expected","key",i.path.join(".")));else{if("union"===i.type)continue;"enums"===i.type?n.push(t.localize("ui.errors.config.key_wrong_type","key",i.path.join("."),"type_correct",i.message.replace("Expected ","").split(", ")[0],"type_wrong",JSON.stringify(i.value))):n.push(t.localize("ui.errors.config.key_wrong_type","key",i.path.join("."),"type_correct",i.refinement||i.type,"type_wrong",JSON.stringify(i.value)))}return{warnings:n,errors:o}}}),zo=kt(()=>{});function Mo(t){const e=t.language||"en";return t.translationMetadata.translations[e]&&t.translationMetadata.translations[e].isRTL||!1}var Io,Po,jo,No,Oo,Bo=kt(()=>{}),Do=kt(()=>{Io=(t,e,o=!1)=>{let n;const i=(...i)=>{const a=o&&!n;clearTimeout(n),n=window.setTimeout(()=>{n=void 0,o||t(...i)},e),a&&t(...i)};return i.cancel=()=>{clearTimeout(n)},i}}),Ho=kt(()=>{Po=(t,e)=>{if(t===e)return!0;if(t&&e&&"object"==typeof t&&"object"==typeof e){if(t.constructor!==e.constructor)return!1;let o,n;if(Array.isArray(t)){if(n=t.length,n!==e.length)return!1;for(o=n;0!==o--;)if(!Po(t[o],e[o]))return!1;return!0}if(t instanceof Map&&e instanceof Map){if(t.size!==e.size)return!1;for(o of t.entries())if(!e.has(o[0]))return!1;for(o of t.entries())if(!Po(o[1],e.get(o[0])))return!1;return!0}if(t instanceof Set&&e instanceof Set){if(t.size!==e.size)return!1;for(o of t.entries())if(!e.has(o[0]))return!1;return!0}if(ArrayBuffer.isView(t)&&ArrayBuffer.isView(e)){if(n=t.length,n!==e.length)return!1;for(o=n;0!==o--;)if(t[o]!==e[o])return!1;return!0}if(t.constructor===RegExp)return t.source===e.source&&t.flags===e.flags;if(t.valueOf!==Object.prototype.valueOf)return t.valueOf()===e.valueOf();if(t.toString!==Object.prototype.toString)return t.toString()===e.toString();const i=Object.keys(t);if(n=i.length,n!==Object.keys(e).length)return!1;for(o=n;0!==o--;)if(!Object.prototype.hasOwnProperty.call(e,i[o]))return!1;for(o=n;0!==o--;){const n=i[o];if(!Po(t[n],e[n]))return!1}return!0}return t!=t&&e!=e}}),Lo=kt(()=>{}),Ro=kt(()=>{jo={auto:1,heat_cool:2,heat:3,cool:4,dry:5,fan_only:6,off:7},No=(t,e)=>jo[t]-jo[e],Oo=/* @__PURE__ */function(t){return t[t.TARGET_TEMPERATURE=1]="TARGET_TEMPERATURE",t[t.TARGET_TEMPERATURE_RANGE=2]="TARGET_TEMPERATURE_RANGE",t[t.TARGET_HUMIDITY=4]="TARGET_HUMIDITY",t[t.FAN_MODE=8]="FAN_MODE",t[t.PRESET_MODE=16]="PRESET_MODE",t[t.SWING_MODE=32]="SWING_MODE",t[t.AUX_HEAT=64]="AUX_HEAT",t[t.TURN_OFF=128]="TURN_OFF",t[t.TURN_ON=256]="TURN_ON",t[t.SWING_HORIZONTAL_MODE=512]="SWING_HORIZONTAL_MODE",t}({})});var Uo,Vo,Fo,Ko=kt(()=>{});function Go(t){const e=ve(t.entity_id),o=t.state;if(["button","input_button","scene"].includes(e))return o!==Uo;if(Fo.includes(o))return!1;switch(e){case"cover":case"valve":return!["closed","closing"].includes(o);case"device_tracker":case"person":return"not_home"!==o;case"media_player":return"standby"!==o;case"vacuum":return!["idle","docked","paused"].includes(o);case"plant":return"problem"===o;default:return!0}}function qo(t){return t.state!==Uo}function Yo(t){return"off"===t.state}function Wo(t){return t.attributes.entity_picture_local||t.attributes.entity_picture}var Xo,Zo,Jo,Qo,tn,en,on,nn,an,rn,sn,ln=kt(()=>{Ge(),Fo=[Uo="unavailable",Vo="unknown","off"]}),cn=kt(()=>{}),un=kt(()=>{}),dn=kt(()=>{}),hn=kt(()=>{Zo=[(Xo=/* @__PURE__ */function(t){return t.UNKNOWN="unknown",t.ONOFF="onoff",t.BRIGHTNESS="brightness",t.COLOR_TEMP="color_temp",t.HS="hs",t.XY="xy",t.RGB="rgb",t.RGBW="rgbw",t.RGBWW="rgbww",t.WHITE="white",t}({})).HS,Xo.XY,Xo.RGB,Xo.RGBW,Xo.RGBWW],Jo=[...Zo,Xo.COLOR_TEMP,Xo.BRIGHTNESS,Xo.WHITE],Qo=t=>{var e;return(null===(e=t.attributes.supported_color_modes)||void 0===e?void 0:e.some(t=>Zo.includes(t)))||!1},tn=t=>{var e;return(null===(e=t.attributes.supported_color_modes)||void 0===e?void 0:e.some(t=>Jo.includes(t)))||!1}}),pn=kt(()=>{en="locked",on="locking",nn="unlocked",an="unlocking"}),mn=kt(()=>{}),fn=kt(()=>{rn=t=>{let e;switch(t.attributes.media_content_type){case"music":case"image":e=t.attributes.media_artist;break;case"playlist":e=t.attributes.media_playlist;break;case"tvshow":e=t.attributes.media_series_title,t.attributes.media_season&&(e+=" S"+t.attributes.media_season,t.attributes.media_episode&&(e+="E"+t.attributes.media_episode));break;default:e=t.attributes.app_name||""}return e}});function _n(t,e){return t===e||!(!sn(t)||!sn(e))}function gn(t,e){if(t.length!==e.length)return!1;for(var o=0;o<t.length;o++)if(!_n(t[o],e[o]))return!1;return!0}function vn(t,e){void 0===e&&(e=gn);var o=null;function n(){for(var n=[],i=0;i<arguments.length;i++)n[i]=arguments[i];if(o&&o.lastThis===this&&e(n,o.lastArgs))return o.lastResult;var a=t.apply(this,n);return o={lastResult:a,lastArgs:n,lastThis:this},a}return n.clear=function(){o=null},n}var yn,bn,wn,kn,Cn,$n,En,xn,An,Sn,Tn,zn,Mn,In,Pn,jn,Nn=kt(()=>{sn=Number.isNaN||function(t){return"number"==typeof t&&t!=t}}),On=kt(()=>{Nn(),vn(t=>new Intl.Collator(t)),vn(t=>new Intl.Collator(t,{sensitivity:"accent"}))}),Bn=kt(()=>{Ye(),On(),yn=t=>bn(t.attributes),bn=t=>we(t,4)&&"number"==typeof t.in_progress,wn=t=>yn(t)||!!t.attributes.in_progress}),Dn=kt(()=>{kn="cleaning",Cn="docked",$n="idle",En="returning",xn=1024,An=8192}),Hn=kt(()=>{oe(),Sn=(t,e,o)=>t.subscribeMessage(t=>e(t),ee({type:"render_template"},o))}),Ln=kt(()=>{}),Rn=kt(()=>{}),Un=kt(()=>{Be()}),Vn=kt(()=>{Vt(),Un(),Ve(),Ho(),Tn="ontouchstart"in window||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0,zn=class extends HTMLElement{constructor(...t){super(...t),this.holdTime=500,this.held=!1,this.cancelled=!1}connectedCallback(){Object.assign(this.style,{position:"fixed",width:Tn?"100px":"50px",height:Tn?"100px":"50px",transform:"translate(-50%, -50%) scale(0)",pointerEvents:"none",zIndex:"999",background:"var(--primary-color)",display:null,opacity:"0.2",borderRadius:"50%",transition:"transform 180ms ease-in-out"}),["touchcancel","mouseout","mouseup","touchmove","mousewheel","wheel","scroll"].forEach(t=>{document.addEventListener(t,()=>{this.cancelled=!0,this.timer&&(this._stopAnimation(),clearTimeout(this.timer),this.timer=void 0)},{passive:!0})})}bind(t,e={}){t.actionHandler&&Po(e,t.actionHandler.options)||(t.actionHandler?(t.removeEventListener("touchstart",t.actionHandler.start),t.removeEventListener("touchend",t.actionHandler.end),t.removeEventListener("touchcancel",t.actionHandler.end),t.removeEventListener("mousedown",t.actionHandler.start),t.removeEventListener("click",t.actionHandler.end),t.removeEventListener("keydown",t.actionHandler.handleKeyDown)):t.addEventListener("contextmenu",t=>{const e=t||window.event;return e.preventDefault&&e.preventDefault(),e.stopPropagation&&e.stopPropagation(),e.cancelBubble=!0,e.returnValue=!1,!1}),t.actionHandler={options:e},e.disabled||(t.actionHandler.start=t=>{let o,n;this.cancelled=!1,t.touches?(o=t.touches[0].clientX,n=t.touches[0].clientY):(o=t.clientX,n=t.clientY),e.hasHold&&(this.held=!1,this.timer=window.setTimeout(()=>{this._startAnimation(o,n),this.held=!0},this.holdTime))},t.actionHandler.end=t=>{if("touchcancel"===t.type||"touchend"===t.type&&this.cancelled)return;const o=t.target;t.cancelable&&t.preventDefault(),e.hasHold&&(clearTimeout(this.timer),this._stopAnimation(),this.timer=void 0),e.hasHold&&this.held?ge(o,"action",{action:"hold"}):e.hasDoubleClick?"click"===t.type&&t.detail<2||!this.dblClickTimeout?this.dblClickTimeout=window.setTimeout(()=>{this.dblClickTimeout=void 0,!1!==e.hasTap&&ge(o,"action",{action:"tap"})},250):(clearTimeout(this.dblClickTimeout),this.dblClickTimeout=void 0,ge(o,"action",{action:"double_tap"})):!1!==e.hasTap&&ge(o,"action",{action:"tap"})},t.actionHandler.handleKeyDown=t=>{["Enter"," "].includes(t.key)&&t.currentTarget.actionHandler.end(t)},t.addEventListener("touchstart",t.actionHandler.start,{passive:!0}),t.addEventListener("touchend",t.actionHandler.end),t.addEventListener("touchcancel",t.actionHandler.end),t.addEventListener("mousedown",t.actionHandler.start,{passive:!0}),t.addEventListener("click",t.actionHandler.end),t.addEventListener("keydown",t.actionHandler.handleKeyDown)))}_startAnimation(t,e){Object.assign(this.style,{left:`${t}px`,top:`${e}px`,transform:"translate(-50%, -50%) scale(1)"})}_stopAnimation(){Object.assign(this.style,{left:null,top:null,transform:"translate(-50%, -50%) scale(0)"})}},Mn=()=>{const t=document.body;if(t.querySelector("action-handler"))return t.querySelector("action-handler");customElements.get("action-handler")||customElements.define("action-handler",zn);const e=document.createElement("action-handler");return t.appendChild(e),e},In=(t,e)=>{const o=Mn();o&&o.bind(t,e)},Pn=ue(class extends de{update(t,[e]){return In(t.element,e),tt}render(t){}})}),Fn=kt(()=>{}),Kn=kt(()=>{}),Gn=kt(()=>{Ve(),jn=async(t,e,o,n)=>{ge(t,"hass-action",{config:o,action:n})}});function qn(t){return void 0!==t&&"none"!==t.action}var Yn,Wn,Xn,Zn,Jn,Qn,ti,ei,oi,ni,ii,ai,ri=kt(()=>{}),si=kt(()=>{}),li=kt(()=>{So(),Yn=ko({user:$o()}),Wn=xo([vo(),ko({text:Co($o()),excemptions:Co(go(Yn))})]),Xn=ko({action:bo("url"),url_path:$o(),confirmation:Co(Wn)}),Zn=ko({action:yo(["call-service","perform-action"]),service:Co($o()),perform_action:Co($o()),service_data:Co(ko()),data:Co(ko()),target:Co(ko({entity_id:Co(xo([$o(),go($o())])),device_id:Co(xo([$o(),go($o())])),area_id:Co(xo([$o(),go($o())])),floor_id:Co(xo([$o(),go($o())])),label_id:Co(xo([$o(),go($o())]))})),confirmation:Co(Wn)}),Jn=ko({action:bo("navigate"),navigation_path:$o(),navigation_replace:Co(vo()),confirmation:Co(Wn)}),Qn=Eo({action:bo("assist"),pipeline_id:Co($o()),start_listening:Co(vo())}),ti=Eo({action:bo("more-info"),entity:Co($o())}),ei=Eo({action:bo("fire-dom-event")}),oi=ko({action:yo(["none","toggle","more-info","call-service","perform-action","url","navigate","assist"]),confirmation:Co(Wn)}),ni=fo(t=>{if(t&&"object"==typeof t&&"action"in t)switch(t.action){case"call-service":case"perform-action":return Zn;case"fire-dom-event":return ei;case"navigate":return Jn;case"url":return Xn;case"assist":return Qn;case"more-info":return ti}return oi})}),ci=kt(()=>{}),ui=kt(()=>{Vt(),ii=l`
  #sortable a:nth-of-type(2n) paper-icon-item {
    animation-name: keyframes1;
    animation-iteration-count: infinite;
    transform-origin: 50% 10%;
    animation-delay: -0.75s;
    animation-duration: 0.25s;
  }

  #sortable a:nth-of-type(2n-1) paper-icon-item {
    animation-name: keyframes2;
    animation-iteration-count: infinite;
    animation-direction: alternate;
    transform-origin: 30% 5%;
    animation-delay: -0.5s;
    animation-duration: 0.33s;
  }

  #sortable a {
    height: 48px;
    display: flex;
  }

  #sortable {
    outline: none;
    display: block !important;
  }

  .hidden-panel {
    display: flex !important;
  }

  .sortable-fallback {
    display: none;
  }

  .sortable-ghost {
    opacity: 0.4;
  }

  .sortable-fallback {
    opacity: 0;
  }

  @keyframes keyframes1 {
    0% {
      transform: rotate(-1deg);
      animation-timing-function: ease-in;
    }

    50% {
      transform: rotate(1.5deg);
      animation-timing-function: ease-out;
    }
  }

  @keyframes keyframes2 {
    0% {
      transform: rotate(1deg);
      animation-timing-function: ease-in;
    }

    50% {
      transform: rotate(-1.5deg);
      animation-timing-function: ease-out;
    }
  }

  .show-panel,
  .hide-panel {
    display: none;
    position: absolute;
    top: 0;
    right: 4px;
    --mdc-icon-button-size: 40px;
  }

  :host([rtl]) .show-panel {
    right: initial;
    left: 4px;
  }

  .hide-panel {
    top: 4px;
    right: 8px;
  }

  :host([rtl]) .hide-panel {
    right: initial;
    left: 8px;
  }

  :host([expanded]) .hide-panel {
    display: block;
  }

  :host([expanded]) .show-panel {
    display: inline-flex;
  }

  paper-icon-item.hidden-panel,
  paper-icon-item.hidden-panel span,
  paper-icon-item.hidden-panel ha-icon[slot="item-icon"] {
    color: var(--secondary-text-color);
    cursor: pointer;
  }
`}),di=kt(()=>{}),hi=kt(()=>{ai=(t,e,o,n)=>{const[i,a,r]=t.split(".",3);return Number(i)>e||Number(i)===e&&(void 0===n?Number(a)>=o:Number(a)>o)||void 0!==n&&Number(i)===e&&Number(a)===o&&Number(r)>=n}}),pi=kt(()=>{Ue(),Ve(),Ke(),Ge(),qe(),Ye(),We(),Je(),Ze(),To(),zo(),Bo(),Do(),Ho(),Lo(),Ro(),Ko(),ln(),cn(),un(),dn(),hn(),pn(),mn(),Fe(),fn(),Xe(),Bn(),Dn(),Hn(),Ln(),Rn(),Vn(),Fn(),Kn(),Gn(),ri(),si(),li(),ci(),ui(),di(),hi()});At(),Oe(),He(),Re(),pi(),Nn(),On();vn(t=>{const e={};for(const o of t)e[o.entity_id]=o;return e}),vn(t=>{const e={};for(const o of t)e[o.id]=o;return e});var mi,fi,_i,gi,vi=/* @__PURE__ */function(t){return t[t.ARM_HOME=1]="ARM_HOME",t[t.ARM_AWAY=2]="ARM_AWAY",t[t.ARM_NIGHT=4]="ARM_NIGHT",t[t.TRIGGER=8]="TRIGGER",t[t.ARM_CUSTOM_BYPASS=16]="ARM_CUSTOM_BYPASS",t[t.ARM_VACATION=32]="ARM_VACATION",t}({}),yi={armed_home:{feature:vi.ARM_HOME,service:"alarm_arm_home",icon:"mdi:home"},armed_away:{feature:vi.ARM_AWAY,service:"alarm_arm_away",icon:"mdi:lock"},armed_night:{feature:vi.ARM_NIGHT,service:"alarm_arm_night",icon:"mdi:moon-waning-crescent"},armed_vacation:{feature:vi.ARM_VACATION,service:"alarm_arm_vacation",icon:"mdi:airplane"},armed_custom_bypass:{feature:vi.ARM_CUSTOM_BYPASS,service:"alarm_arm_custom_bypass",icon:"mdi:shield"},disarmed:{service:"alarm_disarm",icon:"mdi:shield-off"}};function bi(t,e){const o=e&&e.cache?e.cache:_i,n=e&&e.serializer?e.serializer:mi;return(e&&e.strategy?e.strategy:$i)(t,{cache:o,serializer:n})}function wi(t,e,o,n){const i=null==(a=n)||"number"==typeof a||"boolean"==typeof a?n:o(n);var a;let r=e.get(i);return void 0===r&&(r=t.call(this,n),e.set(i,r)),r}function ki(t,e,o){const n=Array.prototype.slice.call(arguments,3),i=o(n);let a=e.get(i);return void 0===a&&(a=t.apply(this,n),e.set(i,a)),a}function Ci(t,e,o,n,i){return o.bind(e,t,n,i)}function $i(t,e){return Ci(t,this,1===t.length?wi:ki,e.cache.create(),e.serializer)}function Ei(t,e){return Ci(t,this,ki,e.cache.create(),e.serializer)}function xi(t,e){return Ci(t,this,wi,e.cache.create(),e.serializer)}var Ai,Si,Ti,zi,Mi,Ii,Pi=kt(()=>{mi=function(){return JSON.stringify(arguments)},fi=class{constructor(){this.cache=Object.create(null)}get(t){return this.cache[t]}set(t,e){this.cache[t]=e}},_i={create:function(){return new fi}},gi={variadic:Ei,monadic:xi}});function ji(t){const e={};return t.replace(Ai,t=>{const o=t.length;switch(t[0]){case"G":e.era=4===o?"long":5===o?"narrow":"short";break;case"y":e.year=2===o?"2-digit":"numeric";break;case"Y":case"u":case"U":case"r":throw new RangeError("`Y/u/U/r` (year) patterns are not supported, use `y` instead");case"q":case"Q":throw new RangeError("`q/Q` (quarter) patterns are not supported");case"M":case"L":e.month=["numeric","2-digit","short","long","narrow"][o-1];break;case"w":case"W":throw new RangeError("`w/W` (week) patterns are not supported");case"d":e.day=["numeric","2-digit"][o-1];break;case"D":case"F":case"g":throw new RangeError("`D/F/g` (day) patterns are not supported, use `d` instead");case"E":e.weekday=4===o?"long":5===o?"narrow":"short";break;case"e":if(o<4)throw new RangeError("`e..eee` (weekday) patterns are not supported");e.weekday=["short","long","narrow","short"][o-4];break;case"c":if(o<4)throw new RangeError("`c..ccc` (weekday) patterns are not supported");e.weekday=["short","long","narrow","short"][o-4];break;case"a":e.hour12=!0;break;case"b":case"B":throw new RangeError("`b/B` (period) patterns are not supported, use `a` instead");case"h":e.hourCycle="h12",e.hour=["numeric","2-digit"][o-1];break;case"H":e.hourCycle="h23",e.hour=["numeric","2-digit"][o-1];break;case"K":e.hourCycle="h11",e.hour=["numeric","2-digit"][o-1];break;case"k":e.hourCycle="h24",e.hour=["numeric","2-digit"][o-1];break;case"j":case"J":case"C":throw new RangeError("`j/J/C` (hour) patterns are not supported, use `h/H/K/k` instead");case"m":e.minute=["numeric","2-digit"][o-1];break;case"s":e.second=["numeric","2-digit"][o-1];break;case"S":case"A":throw new RangeError("`S/A` (second) patterns are not supported, use `s` instead");case"z":e.timeZoneName=o<4?"short":"long";break;case"Z":case"O":case"v":case"V":case"X":case"x":throw new RangeError("`Z/O/v/V/X/x` (timeZone) patterns are not supported, use `z` instead")}return""}),e}function Ni(t){return t.replace(/^(.*?)-/,"")}function Oi(t){const e={};return"r"===t[t.length-1]?e.roundingPriority="morePrecision":"s"===t[t.length-1]&&(e.roundingPriority="lessPrecision"),t.replace(zi,function(t,o,n){return"string"!=typeof n?(e.minimumSignificantDigits=o.length,e.maximumSignificantDigits=o.length):"+"===n?e.minimumSignificantDigits=o.length:"#"===o[0]?e.maximumSignificantDigits=o.length:(e.minimumSignificantDigits=o.length,e.maximumSignificantDigits=o.length+("string"==typeof n?n.length:0)),""}),e}function Bi(t){switch(t){case"sign-auto":return{signDisplay:"auto"};case"sign-accounting":case"()":return{currencySign:"accounting"};case"sign-always":case"+!":return{signDisplay:"always"};case"sign-accounting-always":case"()!":return{signDisplay:"always",currencySign:"accounting"};case"sign-except-zero":case"+?":return{signDisplay:"exceptZero"};case"sign-accounting-except-zero":case"()?":return{signDisplay:"exceptZero",currencySign:"accounting"};case"sign-never":case"+_":return{signDisplay:"never"}}}function Di(t){let e;if("E"===t[0]&&"E"===t[1]?(e={notation:"engineering"},t=t.slice(2)):"E"===t[0]&&(e={notation:"scientific"},t=t.slice(1)),e){const o=t.slice(0,2);if("+!"===o?(e.signDisplay="always",t=t.slice(2)):"+?"===o&&(e.signDisplay="exceptZero",t=t.slice(2)),!Ii.test(t))throw new Error("Malformed concise eng/scientific notation");e.minimumIntegerDigits=t.length}return e}function Hi(t){const e=Bi(t);return e||{}}function Li(t){let e={};for(const o of t){switch(o.stem){case"percent":case"%":e.style="percent";continue;case"%x100":e.style="percent",e.scale=100;continue;case"currency":e.style="currency",e.currency=o.options[0];continue;case"group-off":case",_":e.useGrouping=!1;continue;case"precision-integer":case".":e.maximumFractionDigits=0;continue;case"measure-unit":case"unit":e.style="unit",e.unit=Ni(o.options[0]);continue;case"compact-short":case"K":e.notation="compact",e.compactDisplay="short";continue;case"compact-long":case"KK":e.notation="compact",e.compactDisplay="long";continue;case"scientific":e=ee(ee({},e),{},{notation:"scientific"},o.options.reduce((t,e)=>ee(ee({},t),Hi(e)),{}));continue;case"engineering":e=ee(ee({},e),{},{notation:"engineering"},o.options.reduce((t,e)=>ee(ee({},t),Hi(e)),{}));continue;case"notation-simple":e.notation="standard";continue;case"unit-width-narrow":e.currencyDisplay="narrowSymbol",e.unitDisplay="narrow";continue;case"unit-width-short":e.currencyDisplay="code",e.unitDisplay="short";continue;case"unit-width-full-name":e.currencyDisplay="name",e.unitDisplay="long";continue;case"unit-width-iso-code":e.currencyDisplay="symbol";continue;case"scale":e.scale=parseFloat(o.options[0]);continue;case"rounding-mode-floor":e.roundingMode="floor";continue;case"rounding-mode-ceiling":e.roundingMode="ceil";continue;case"rounding-mode-down":e.roundingMode="trunc";continue;case"rounding-mode-up":e.roundingMode="expand";continue;case"rounding-mode-half-even":e.roundingMode="halfEven";continue;case"rounding-mode-half-down":e.roundingMode="halfTrunc";continue;case"rounding-mode-half-up":e.roundingMode="halfExpand";continue;case"integer-width":if(o.options.length>1)throw new RangeError("integer-width stems only accept a single optional option");o.options[0].replace(Mi,function(t,o,n,i,a,r){if(o)e.minimumIntegerDigits=n.length;else{if(i&&a)throw new Error("We currently do not support maximum integer digits");if(r)throw new Error("We currently do not support exact integer digits")}return""});continue}if(Ii.test(o.stem)){e.minimumIntegerDigits=o.stem.length;continue}if(Ti.test(o.stem)){if(o.options.length>1)throw new RangeError("Fraction-precision stems only accept a single optional option");o.stem.replace(Ti,function(t,o,n,i,a,r){return"*"===n?e.minimumFractionDigits=o.length:i&&"#"===i[0]?e.maximumFractionDigits=i.length:a&&r?(e.minimumFractionDigits=a.length,e.maximumFractionDigits=a.length+r.length):(e.minimumFractionDigits=o.length,e.maximumFractionDigits=o.length),""});const t=o.options[0];"w"===t?e=ee(ee({},e),{},{trailingZeroDisplay:"stripIfInteger"}):t&&(e=ee(ee({},e),Oi(t)));continue}if(zi.test(o.stem)){e=ee(ee({},e),Oi(o.stem));continue}const t=Bi(o.stem);t&&(e=ee(ee({},e),t));const n=Di(o.stem);n&&(e=ee(ee({},e),n))}return e}var Ri,Ui,Vi,Fi,Ki,Gi,qi,Yi,Wi,Xi,Zi,Ji,Qi,ta,ea,oa=kt(()=>{oe(),Ai=/(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g,Si=/[\t-\r \x85\u200E\u200F\u2028\u2029]/i,Ti=/^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g,zi=/^(@+)?(\+|#+)?[rs]?$/g,Mi=/(\*)(0+)|(#+)(0+)|(0+)/g,Ii=/^(0+)$/});function na(t){return t.type===Ui.literal}function ia(t){return t.type===Ui.argument}function aa(t){return t.type===Ui.number}function ra(t){return t.type===Ui.date}function sa(t){return t.type===Ui.time}function la(t){return t.type===Ui.select}function ca(t){return t.type===Ui.plural}function ua(t){return t.type===Ui.pound}function da(t){return t.type===Ui.tag}function ha(t){return!(!t||"object"!=typeof t||t.type!==Vi.number)}function pa(t){return!(!t||"object"!=typeof t||t.type!==Vi.dateTime)}function ma(t){let e=t.hourCycle;if(void 0===e&&t.hourCycles&&t.hourCycles.length&&(e=t.hourCycles[0]),e)switch(e){case"h24":return"k";case"h23":return"H";case"h12":return"h";case"h11":return"K";default:throw new Error("Invalid hourCycle")}const o=t.language;let n;return"root"!==o&&(n=t.maximize().region),(Ki[n||""]||Ki[o||""]||Ki[`${o}-001`]||Ki["001"])[0]}function fa(t,e){return{start:t,end:e}}function _a(t){return t>=97&&t<=122||t>=65&&t<=90}function ga(t){return 45===t||46===t||t>=48&&t<=57||95===t||t>=97&&t<=122||t>=65&&t<=90||183==t||t>=192&&t<=214||t>=216&&t<=246||t>=248&&t<=893||t>=895&&t<=8191||t>=8204&&t<=8205||t>=8255&&t<=8256||t>=8304&&t<=8591||t>=11264&&t<=12271||t>=12289&&t<=55295||t>=63744&&t<=64975||t>=65008&&t<=65533||t>=65536&&t<=983039}function va(t){return t>=9&&t<=13||32===t||133===t||t>=8206&&t<=8207||8232===t||8233===t}function ya(t){t.forEach(t=>{if(delete t.location,la(t)||ca(t))for(const e in t.options)delete t.options[e].location,ya(t.options[e].value);else aa(t)&&ha(t.style)||(ra(t)||sa(t))&&pa(t.style)?delete t.style.location:da(t)&&ya(t.children)})}function ba(t,e={}){e=ee({shouldParseSkeletons:!0,requiresOtherClause:!0},e);const o=new ea(t,e).parse();if(o.err){const t=SyntaxError(Ri[o.err.kind]);throw t.location=o.err.location,t.originalMessage=o.err.message,t}return(null==e?void 0:e.captureLocation)||ya(o.val),o.val}var wa=kt(()=>{oa(),oe(),Ri=/* @__PURE__ */function(t){return t[t.EXPECT_ARGUMENT_CLOSING_BRACE=1]="EXPECT_ARGUMENT_CLOSING_BRACE",t[t.EMPTY_ARGUMENT=2]="EMPTY_ARGUMENT",t[t.MALFORMED_ARGUMENT=3]="MALFORMED_ARGUMENT",t[t.EXPECT_ARGUMENT_TYPE=4]="EXPECT_ARGUMENT_TYPE",t[t.INVALID_ARGUMENT_TYPE=5]="INVALID_ARGUMENT_TYPE",t[t.EXPECT_ARGUMENT_STYLE=6]="EXPECT_ARGUMENT_STYLE",t[t.INVALID_NUMBER_SKELETON=7]="INVALID_NUMBER_SKELETON",t[t.INVALID_DATE_TIME_SKELETON=8]="INVALID_DATE_TIME_SKELETON",t[t.EXPECT_NUMBER_SKELETON=9]="EXPECT_NUMBER_SKELETON",t[t.EXPECT_DATE_TIME_SKELETON=10]="EXPECT_DATE_TIME_SKELETON",t[t.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE=11]="UNCLOSED_QUOTE_IN_ARGUMENT_STYLE",t[t.EXPECT_SELECT_ARGUMENT_OPTIONS=12]="EXPECT_SELECT_ARGUMENT_OPTIONS",t[t.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE=13]="EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE",t[t.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE=14]="INVALID_PLURAL_ARGUMENT_OFFSET_VALUE",t[t.EXPECT_SELECT_ARGUMENT_SELECTOR=15]="EXPECT_SELECT_ARGUMENT_SELECTOR",t[t.EXPECT_PLURAL_ARGUMENT_SELECTOR=16]="EXPECT_PLURAL_ARGUMENT_SELECTOR",t[t.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT=17]="EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT",t[t.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT=18]="EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT",t[t.INVALID_PLURAL_ARGUMENT_SELECTOR=19]="INVALID_PLURAL_ARGUMENT_SELECTOR",t[t.DUPLICATE_PLURAL_ARGUMENT_SELECTOR=20]="DUPLICATE_PLURAL_ARGUMENT_SELECTOR",t[t.DUPLICATE_SELECT_ARGUMENT_SELECTOR=21]="DUPLICATE_SELECT_ARGUMENT_SELECTOR",t[t.MISSING_OTHER_CLAUSE=22]="MISSING_OTHER_CLAUSE",t[t.INVALID_TAG=23]="INVALID_TAG",t[t.INVALID_TAG_NAME=25]="INVALID_TAG_NAME",t[t.UNMATCHED_CLOSING_TAG=26]="UNMATCHED_CLOSING_TAG",t[t.UNCLOSED_TAG=27]="UNCLOSED_TAG",t}({}),Ui=/* @__PURE__ */function(t){return t[t.literal=0]="literal",t[t.argument=1]="argument",t[t.number=2]="number",t[t.date=3]="date",t[t.time=4]="time",t[t.select=5]="select",t[t.plural=6]="plural",t[t.pound=7]="pound",t[t.tag=8]="tag",t}({}),Vi=/* @__PURE__ */function(t){return t[t.number=0]="number",t[t.dateTime=1]="dateTime",t}({}),Fi=/[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/,Ki={"001":["H","h"],419:["h","H","hB","hb"],AC:["H","h","hb","hB"],AD:["H","hB"],AE:["h","hB","hb","H"],AF:["H","hb","hB","h"],AG:["h","hb","H","hB"],AI:["H","h","hb","hB"],AL:["h","H","hB"],AM:["H","hB"],AO:["H","hB"],AR:["h","H","hB","hb"],AS:["h","H"],AT:["H","hB"],AU:["h","hb","H","hB"],AW:["H","hB"],AX:["H"],AZ:["H","hB","h"],BA:["H","hB","h"],BB:["h","hb","H","hB"],BD:["h","hB","H"],BE:["H","hB"],BF:["H","hB"],BG:["H","hB","h"],BH:["h","hB","hb","H"],BI:["H","h"],BJ:["H","hB"],BL:["H","hB"],BM:["h","hb","H","hB"],BN:["hb","hB","h","H"],BO:["h","H","hB","hb"],BQ:["H"],BR:["H","hB"],BS:["h","hb","H","hB"],BT:["h","H"],BW:["H","h","hb","hB"],BY:["H","h"],BZ:["H","h","hb","hB"],CA:["h","hb","H","hB"],CC:["H","h","hb","hB"],CD:["hB","H"],CF:["H","h","hB"],CG:["H","hB"],CH:["H","hB","h"],CI:["H","hB"],CK:["H","h","hb","hB"],CL:["h","H","hB","hb"],CM:["H","h","hB"],CN:["H","hB","hb","h"],CO:["h","H","hB","hb"],CP:["H"],CR:["h","H","hB","hb"],CU:["h","H","hB","hb"],CV:["H","hB"],CW:["H","hB"],CX:["H","h","hb","hB"],CY:["h","H","hb","hB"],CZ:["H"],DE:["H","hB"],DG:["H","h","hb","hB"],DJ:["h","H"],DK:["H"],DM:["h","hb","H","hB"],DO:["h","H","hB","hb"],DZ:["h","hB","hb","H"],EA:["H","h","hB","hb"],EC:["h","H","hB","hb"],EE:["H","hB"],EG:["h","hB","hb","H"],EH:["h","hB","hb","H"],ER:["h","H"],ES:["H","hB","h","hb"],ET:["hB","hb","h","H"],FI:["H"],FJ:["h","hb","H","hB"],FK:["H","h","hb","hB"],FM:["h","hb","H","hB"],FO:["H","h"],FR:["H","hB"],GA:["H","hB"],GB:["H","h","hb","hB"],GD:["h","hb","H","hB"],GE:["H","hB","h"],GF:["H","hB"],GG:["H","h","hb","hB"],GH:["h","H"],GI:["H","h","hb","hB"],GL:["H","h"],GM:["h","hb","H","hB"],GN:["H","hB"],GP:["H","hB"],GQ:["H","hB","h","hb"],GR:["h","H","hb","hB"],GS:["H","h","hb","hB"],GT:["h","H","hB","hb"],GU:["h","hb","H","hB"],GW:["H","hB"],GY:["h","hb","H","hB"],HK:["h","hB","hb","H"],HN:["h","H","hB","hb"],HR:["H","hB"],HU:["H","h"],IC:["H","h","hB","hb"],ID:["H"],IE:["H","h","hb","hB"],IL:["H","hB"],IM:["H","h","hb","hB"],IN:["h","H"],IO:["H","h","hb","hB"],IQ:["h","hB","hb","H"],IR:["hB","H"],IS:["H"],IT:["H","hB"],JE:["H","h","hb","hB"],JM:["h","hb","H","hB"],JO:["h","hB","hb","H"],JP:["H","K","h"],KE:["hB","hb","H","h"],KG:["H","h","hB","hb"],KH:["hB","h","H","hb"],KI:["h","hb","H","hB"],KM:["H","h","hB","hb"],KN:["h","hb","H","hB"],KP:["h","H","hB","hb"],KR:["h","H","hB","hb"],KW:["h","hB","hb","H"],KY:["h","hb","H","hB"],KZ:["H","hB"],LA:["H","hb","hB","h"],LB:["h","hB","hb","H"],LC:["h","hb","H","hB"],LI:["H","hB","h"],LK:["H","h","hB","hb"],LR:["h","hb","H","hB"],LS:["h","H"],LT:["H","h","hb","hB"],LU:["H","h","hB"],LV:["H","hB","hb","h"],LY:["h","hB","hb","H"],MA:["H","h","hB","hb"],MC:["H","hB"],MD:["H","hB"],ME:["H","hB","h"],MF:["H","hB"],MG:["H","h"],MH:["h","hb","H","hB"],MK:["H","h","hb","hB"],ML:["H"],MM:["hB","hb","H","h"],MN:["H","h","hb","hB"],MO:["h","hB","hb","H"],MP:["h","hb","H","hB"],MQ:["H","hB"],MR:["h","hB","hb","H"],MS:["H","h","hb","hB"],MT:["H","h"],MU:["H","h"],MV:["H","h"],MW:["h","hb","H","hB"],MX:["h","H","hB","hb"],MY:["hb","hB","h","H"],MZ:["H","hB"],NA:["h","H","hB","hb"],NC:["H","hB"],NE:["H"],NF:["H","h","hb","hB"],NG:["H","h","hb","hB"],NI:["h","H","hB","hb"],NL:["H","hB"],NO:["H","h"],NP:["H","h","hB"],NR:["H","h","hb","hB"],NU:["H","h","hb","hB"],NZ:["h","hb","H","hB"],OM:["h","hB","hb","H"],PA:["h","H","hB","hb"],PE:["h","H","hB","hb"],PF:["H","h","hB"],PG:["h","H"],PH:["h","hB","hb","H"],PK:["h","hB","H"],PL:["H","h"],PM:["H","hB"],PN:["H","h","hb","hB"],PR:["h","H","hB","hb"],PS:["h","hB","hb","H"],PT:["H","hB"],PW:["h","H"],PY:["h","H","hB","hb"],QA:["h","hB","hb","H"],RE:["H","hB"],RO:["H","hB"],RS:["H","hB","h"],RU:["H"],RW:["H","h"],SA:["h","hB","hb","H"],SB:["h","hb","H","hB"],SC:["H","h","hB"],SD:["h","hB","hb","H"],SE:["H"],SG:["h","hb","H","hB"],SH:["H","h","hb","hB"],SI:["H","hB"],SJ:["H"],SK:["H"],SL:["h","hb","H","hB"],SM:["H","h","hB"],SN:["H","h","hB"],SO:["h","H"],SR:["H","hB"],SS:["h","hb","H","hB"],ST:["H","hB"],SV:["h","H","hB","hb"],SX:["H","h","hb","hB"],SY:["h","hB","hb","H"],SZ:["h","hb","H","hB"],TA:["H","h","hb","hB"],TC:["h","hb","H","hB"],TD:["h","H","hB"],TF:["H","h","hB"],TG:["H","hB"],TH:["H","h"],TJ:["H","h"],TL:["H","hB","hb","h"],TM:["H","h"],TN:["h","hB","hb","H"],TO:["h","H"],TR:["H","hB"],TT:["h","hb","H","hB"],TW:["hB","hb","h","H"],TZ:["hB","hb","H","h"],UA:["H","hB","h"],UG:["hB","hb","H","h"],UM:["h","hb","H","hB"],US:["h","hb","H","hB"],UY:["h","H","hB","hb"],UZ:["H","hB","h"],VA:["H","h","hB"],VC:["h","hb","H","hB"],VE:["h","H","hB","hb"],VG:["h","hb","H","hB"],VI:["h","hb","H","hB"],VN:["H","h"],VU:["h","H"],WF:["H","hB"],WS:["h","H"],XK:["H","hB","h"],YE:["h","hB","hb","H"],YT:["H","hB"],ZA:["H","h","hb","hB"],ZM:["h","hb","H","hB"],ZW:["H","h"],"af-ZA":["H","h","hB","hb"],"ar-001":["h","hB","hb","H"],"ca-ES":["H","h","hB"],"en-001":["h","hb","H","hB"],"en-HK":["h","hb","H","hB"],"en-IL":["H","h","hb","hB"],"en-MY":["h","hb","H","hB"],"es-BR":["H","h","hB","hb"],"es-ES":["H","h","hB","hb"],"es-GQ":["H","h","hB","hb"],"fr-CA":["H","h","hB"],"gl-ES":["H","h","hB"],"gu-IN":["hB","hb","h","H"],"hi-IN":["hB","h","H"],"it-CH":["H","h","hB"],"it-IT":["H","h","hB"],"kn-IN":["hB","h","H"],"ku-SY":["H","hB"],"ml-IN":["hB","h","H"],"mr-IN":["hB","hb","h","H"],"pa-IN":["hB","hb","h","H"],"ta-IN":["hB","h","hb","H"],"te-IN":["hB","h","H"],"zu-ZA":["H","hB","hb","h"]},Gi=new RegExp(`^${Fi.source}*`),qi=new RegExp(`${Fi.source}*$`),Yi=!!Object.fromEntries,Wi=!!String.prototype.trimStart,Xi=!!String.prototype.trimEnd,Zi=Yi?Object.fromEntries:function(t){const e={};for(const[o,n]of t)e[o]=n;return e},Ji=Wi?function(t){return t.trimStart()}:function(t){return t.replace(Gi,"")},Qi=Xi?function(t){return t.trimEnd()}:function(t){return t.replace(qi,"")},ta=/* @__PURE__ */new RegExp("([^\\p{White_Space}\\p{Pattern_Syntax}]*)","yu"),ea=class{constructor(t,e={}){this.message=t,this.position={offset:0,line:1,column:1},this.ignoreTag=!!e.ignoreTag,this.locale=e.locale,this.requiresOtherClause=!!e.requiresOtherClause,this.shouldParseSkeletons=!!e.shouldParseSkeletons}parse(){if(0!==this.offset())throw Error("parser can only be used once");return this.parseMessage(0,"",!1)}parseMessage(t,e,o){let n=[];for(;!this.isEOF();){const i=this.char();if(123===i){const e=this.parseArgument(t,o);if(e.err)return e;n.push(e.val)}else{if(125===i&&t>0)break;if(35!==i||"plural"!==e&&"selectordinal"!==e){if(60===i&&!this.ignoreTag&&47===this.peek()){if(o)break;return this.error(Ri.UNMATCHED_CLOSING_TAG,fa(this.clonePosition(),this.clonePosition()))}if(60===i&&!this.ignoreTag&&_a(this.peek()||0)){const o=this.parseTag(t,e);if(o.err)return o;n.push(o.val)}else{const o=this.parseLiteral(t,e);if(o.err)return o;n.push(o.val)}}else{const t=this.clonePosition();this.bump(),n.push({type:Ui.pound,location:fa(t,this.clonePosition())})}}}return{val:n,err:null}}parseTag(t,e){const o=this.clonePosition();this.bump();const n=this.parseTagName();if(this.bumpSpace(),this.bumpIf("/>"))return{val:{type:Ui.literal,value:`<${n}/>`,location:fa(o,this.clonePosition())},err:null};if(this.bumpIf(">")){const i=this.parseMessage(t+1,e,!0);if(i.err)return i;const a=i.val,r=this.clonePosition();if(this.bumpIf("</")){if(this.isEOF()||!_a(this.char()))return this.error(Ri.INVALID_TAG,fa(r,this.clonePosition()));const t=this.clonePosition();return n!==this.parseTagName()?this.error(Ri.UNMATCHED_CLOSING_TAG,fa(t,this.clonePosition())):(this.bumpSpace(),this.bumpIf(">")?{val:{type:Ui.tag,value:n,children:a,location:fa(o,this.clonePosition())},err:null}:this.error(Ri.INVALID_TAG,fa(r,this.clonePosition())))}return this.error(Ri.UNCLOSED_TAG,fa(o,this.clonePosition()))}return this.error(Ri.INVALID_TAG,fa(o,this.clonePosition()))}parseTagName(){const t=this.offset();for(this.bump();!this.isEOF()&&ga(this.char());)this.bump();return this.message.slice(t,this.offset())}parseLiteral(t,e){const o=this.clonePosition();let n="";for(;;){const o=this.tryParseQuote(e);if(o){n+=o;continue}const i=this.tryParseUnquoted(t,e);if(i){n+=i;continue}const a=this.tryParseLeftAngleBracket();if(!a)break;n+=a}const i=fa(o,this.clonePosition());return{val:{type:Ui.literal,value:n,location:i},err:null}}tryParseLeftAngleBracket(){return this.isEOF()||60!==this.char()||!this.ignoreTag&&(_a(t=this.peek()||0)||47===t)?null:(this.bump(),"<");var t}tryParseQuote(t){if(this.isEOF()||39!==this.char())return null;switch(this.peek()){case 39:return this.bump(),this.bump(),"'";case 123:case 60:case 62:case 125:break;case 35:if("plural"===t||"selectordinal"===t)break;return null;default:return null}this.bump();const e=[this.char()];for(this.bump();!this.isEOF();){const t=this.char();if(39===t){if(39!==this.peek()){this.bump();break}e.push(39),this.bump()}else e.push(t);this.bump()}return String.fromCodePoint(...e)}tryParseUnquoted(t,e){if(this.isEOF())return null;const o=this.char();return 60===o||123===o||35===o&&("plural"===e||"selectordinal"===e)||125===o&&t>0?null:(this.bump(),String.fromCodePoint(o))}parseArgument(t,e){const o=this.clonePosition();if(this.bump(),this.bumpSpace(),this.isEOF())return this.error(Ri.EXPECT_ARGUMENT_CLOSING_BRACE,fa(o,this.clonePosition()));if(125===this.char())return this.bump(),this.error(Ri.EMPTY_ARGUMENT,fa(o,this.clonePosition()));let n=this.parseIdentifierIfPossible().value;if(!n)return this.error(Ri.MALFORMED_ARGUMENT,fa(o,this.clonePosition()));if(this.bumpSpace(),this.isEOF())return this.error(Ri.EXPECT_ARGUMENT_CLOSING_BRACE,fa(o,this.clonePosition()));switch(this.char()){case 125:return this.bump(),{val:{type:Ui.argument,value:n,location:fa(o,this.clonePosition())},err:null};case 44:return this.bump(),this.bumpSpace(),this.isEOF()?this.error(Ri.EXPECT_ARGUMENT_CLOSING_BRACE,fa(o,this.clonePosition())):this.parseArgumentOptions(t,e,n,o);default:return this.error(Ri.MALFORMED_ARGUMENT,fa(o,this.clonePosition()))}}parseIdentifierIfPossible(){const t=this.clonePosition(),e=this.offset(),o=function(t,e){var o;return ta.lastIndex=e,null!==(o=ta.exec(t)[1])&&void 0!==o?o:""}(this.message,e),n=e+o.length;return this.bumpTo(n),{value:o,location:fa(t,this.clonePosition())}}parseArgumentOptions(t,e,o,n){let i=this.clonePosition(),a=this.parseIdentifierIfPossible().value,r=this.clonePosition();switch(a){case"":return this.error(Ri.EXPECT_ARGUMENT_TYPE,fa(i,r));case"number":case"date":case"time":{var s;this.bumpSpace();let t=null;if(this.bumpIf(",")){this.bumpSpace();const e=this.clonePosition(),o=this.parseSimpleArgStyleIfPossible();if(o.err)return o;const n=Qi(o.val);if(0===n.length)return this.error(Ri.EXPECT_ARGUMENT_STYLE,fa(this.clonePosition(),this.clonePosition()));t={style:n,styleLocation:fa(e,this.clonePosition())}}const e=this.tryParseArgumentClose(n);if(e.err)return e;const i=fa(n,this.clonePosition());if(t&&t.style.startsWith("::")){let e=Ji(t.style.slice(2));if("number"===a){const n=this.parseNumberSkeletonFromString(e,t.styleLocation);return n.err?n:{val:{type:Ui.number,value:o,location:i,style:n.val},err:null}}{if(0===e.length)return this.error(Ri.EXPECT_DATE_TIME_SKELETON,i);let n=e;this.locale&&(n=function(t,e){let o="";for(let n=0;n<t.length;n++){const i=t.charAt(n);if("j"===i){let a=0;for(;n+1<t.length&&t.charAt(n+1)===i;)a++,n++;let r=1+(1&a),s=a<2?1:3+(a>>1),l="a",c=ma(e);for("H"!=c&&"k"!=c||(s=0);s-- >0;)o+=l;for(;r-- >0;)o=c+o}else o+="J"===i?"H":i}return o}(e,this.locale));const r={type:Vi.dateTime,pattern:n,location:t.styleLocation,parsedOptions:this.shouldParseSkeletons?ji(n):{}};return{val:{type:"date"===a?Ui.date:Ui.time,value:o,location:i,style:r},err:null}}}return{val:{type:"number"===a?Ui.number:"date"===a?Ui.date:Ui.time,value:o,location:i,style:null!==(s=null==t?void 0:t.style)&&void 0!==s?s:null},err:null}}case"plural":case"selectordinal":case"select":{const i=this.clonePosition();if(this.bumpSpace(),!this.bumpIf(","))return this.error(Ri.EXPECT_SELECT_ARGUMENT_OPTIONS,fa(i,ee({},i)));this.bumpSpace();let r=this.parseIdentifierIfPossible(),s=0;if("select"!==a&&"offset"===r.value){if(!this.bumpIf(":"))return this.error(Ri.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE,fa(this.clonePosition(),this.clonePosition()));this.bumpSpace();const t=this.tryParseDecimalInteger(Ri.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE,Ri.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE);if(t.err)return t;this.bumpSpace(),r=this.parseIdentifierIfPossible(),s=t.val}const l=this.tryParsePluralOrSelectOptions(t,a,e,r);if(l.err)return l;const c=this.tryParseArgumentClose(n);if(c.err)return c;const u=fa(n,this.clonePosition());return"select"===a?{val:{type:Ui.select,value:o,options:Zi(l.val),location:u},err:null}:{val:{type:Ui.plural,value:o,options:Zi(l.val),offset:s,pluralType:"plural"===a?"cardinal":"ordinal",location:u},err:null}}default:return this.error(Ri.INVALID_ARGUMENT_TYPE,fa(i,r))}}tryParseArgumentClose(t){return this.isEOF()||125!==this.char()?this.error(Ri.EXPECT_ARGUMENT_CLOSING_BRACE,fa(t,this.clonePosition())):(this.bump(),{val:!0,err:null})}parseSimpleArgStyleIfPossible(){let t=0;const e=this.clonePosition();for(;!this.isEOF();)switch(this.char()){case 39:{this.bump();let t=this.clonePosition();if(!this.bumpUntil("'"))return this.error(Ri.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE,fa(t,this.clonePosition()));this.bump();break}case 123:t+=1,this.bump();break;case 125:if(!(t>0))return{val:this.message.slice(e.offset,this.offset()),err:null};t-=1;break;default:this.bump()}return{val:this.message.slice(e.offset,this.offset()),err:null}}parseNumberSkeletonFromString(t,e){let o=[];try{o=function(t){if(0===t.length)throw new Error("Number skeleton cannot be empty");const e=t.split(Si).filter(t=>t.length>0),o=[];for(const n of e){let t=n.split("/");if(0===t.length)throw new Error("Invalid number skeleton");const[e,...i]=t;for(const o of i)if(0===o.length)throw new Error("Invalid number skeleton");o.push({stem:e,options:i})}return o}(t)}catch(n){return this.error(Ri.INVALID_NUMBER_SKELETON,e)}return{val:{type:Vi.number,tokens:o,location:e,parsedOptions:this.shouldParseSkeletons?Li(o):{}},err:null}}tryParsePluralOrSelectOptions(t,e,o,n){let i=!1;const a=[],r=/* @__PURE__ */new Set;let{value:s,location:l}=n;for(;;){if(0===s.length){const t=this.clonePosition();if("select"===e||!this.bumpIf("="))break;{const e=this.tryParseDecimalInteger(Ri.EXPECT_PLURAL_ARGUMENT_SELECTOR,Ri.INVALID_PLURAL_ARGUMENT_SELECTOR);if(e.err)return e;l=fa(t,this.clonePosition()),s=this.message.slice(t.offset,this.offset())}}if(r.has(s))return this.error("select"===e?Ri.DUPLICATE_SELECT_ARGUMENT_SELECTOR:Ri.DUPLICATE_PLURAL_ARGUMENT_SELECTOR,l);"other"===s&&(i=!0),this.bumpSpace();const n=this.clonePosition();if(!this.bumpIf("{"))return this.error("select"===e?Ri.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT:Ri.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT,fa(this.clonePosition(),this.clonePosition()));const c=this.parseMessage(t+1,e,o);if(c.err)return c;const u=this.tryParseArgumentClose(n);if(u.err)return u;a.push([s,{value:c.val,location:fa(n,this.clonePosition())}]),r.add(s),this.bumpSpace(),({value:s,location:l}=this.parseIdentifierIfPossible())}return 0===a.length?this.error("select"===e?Ri.EXPECT_SELECT_ARGUMENT_SELECTOR:Ri.EXPECT_PLURAL_ARGUMENT_SELECTOR,fa(this.clonePosition(),this.clonePosition())):this.requiresOtherClause&&!i?this.error(Ri.MISSING_OTHER_CLAUSE,fa(this.clonePosition(),this.clonePosition())):{val:a,err:null}}tryParseDecimalInteger(t,e){let o=1;const n=this.clonePosition();this.bumpIf("+")||this.bumpIf("-")&&(o=-1);let i=!1,a=0;for(;!this.isEOF();){const t=this.char();if(!(t>=48&&t<=57))break;i=!0,a=10*a+(t-48),this.bump()}const r=fa(n,this.clonePosition());return i?(a*=o,Number.isSafeInteger(a)?{val:a,err:null}:this.error(e,r)):this.error(t,r)}offset(){return this.position.offset}isEOF(){return this.offset()===this.message.length}clonePosition(){return{offset:this.position.offset,line:this.position.line,column:this.position.column}}char(){const t=this.position.offset;if(t>=this.message.length)throw Error("out of bound");const e=this.message.codePointAt(t);if(void 0===e)throw Error(`Offset ${t} is at invalid UTF-16 code unit boundary`);return e}error(t,e){return{val:null,err:{kind:t,message:this.message,location:e}}}bump(){if(this.isEOF())return;const t=this.char();10===t?(this.position.line+=1,this.position.column=1,this.position.offset+=1):(this.position.column+=1,this.position.offset+=t<65536?1:2)}bumpIf(t){if(this.message.startsWith(t,this.offset())){for(let e=0;e<t.length;e++)this.bump();return!0}return!1}bumpUntil(t){const e=this.offset(),o=this.message.indexOf(t,e);return o>=0?(this.bumpTo(o),!0):(this.bumpTo(this.message.length),!1)}bumpTo(t){if(this.offset()>t)throw Error(`targetOffset ${t} must be greater than or equal to the current offset ${this.offset()}`);for(t=Math.min(t,this.message.length);;){const e=this.offset();if(e===t)break;if(e>t)throw Error(`targetOffset ${t} is at invalid UTF-16 code unit boundary`);if(this.bump(),this.isEOF())break}}bumpSpace(){for(;!this.isEOF()&&va(this.char());)this.bump()}peek(){var t;if(this.isEOF())return null;const e=this.char(),o=this.offset();return null!==(t=this.message.charCodeAt(o+(e>=65536?2:1)))&&void 0!==t?t:null}}});var ka=kt(()=>{});function Ca(){return Ca=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var o=arguments[e];for(var n in o)({}).hasOwnProperty.call(o,n)&&(t[n]=o[n])}return t},Ca.apply(null,arguments)}var $a,Ea,xa,Aa,Sa,Ta,za,Ma,Ia=kt(()=>{});function Pa(t){return"function"==typeof t}function ja(t,e,o,n,i,a,r){if(1===t.length&&na(t[0]))return[{type:za.literal,value:t[0].value}];const s=[];for(const c of t){if(na(c)){s.push({type:za.literal,value:c.value});continue}if(ua(c)){"number"==typeof a&&s.push({type:za.literal,value:o.getNumberFormat(e).format(a)});continue}const{value:t}=c;if(!i||!(t in i))throw new Ta(t,r);let l=i[t];if(ia(c))l&&"string"!=typeof l&&"number"!=typeof l&&"bigint"!=typeof l||(l="string"==typeof l||"number"==typeof l||"bigint"==typeof l?String(l):""),s.push({type:"string"==typeof l?za.literal:za.object,value:l});else{if(ra(c)){const t="string"==typeof c.style?n.date[c.style]:pa(c.style)?c.style.parsedOptions:void 0;s.push({type:za.literal,value:o.getDateTimeFormat(e,t).format(l)});continue}if(sa(c)){const t="string"==typeof c.style?n.time[c.style]:pa(c.style)?c.style.parsedOptions:n.time.medium;s.push({type:za.literal,value:o.getDateTimeFormat(e,t).format(l)});continue}if(aa(c)){const t="string"==typeof c.style?n.number[c.style]:ha(c.style)?c.style.parsedOptions:void 0;if(t&&t.scale){const e=t.scale||1;if("bigint"==typeof l){if(!Number.isInteger(e))throw new TypeError(`Cannot apply fractional scale ${e} to bigint value. Scale must be an integer when formatting bigint.`);l*=BigInt(e)}else l*=e}s.push({type:za.literal,value:o.getNumberFormat(e,t).format(l)});continue}if(da(c)){const{children:t,value:l}=c,u=i[l];if(!Pa(u))throw new Sa(l,"function",r);let d=u(ja(t,e,o,n,i,a).map(t=>t.value));Array.isArray(d)||(d=[d]),s.push(...d.map(t=>({type:"string"==typeof t?za.literal:za.object,value:t})))}if(la(c)){const t=l,a=(Object.prototype.hasOwnProperty.call(c.options,t)?c.options[t]:void 0)||c.options.other;if(!a)throw new Aa(c.value,l,Object.keys(c.options),r);s.push(...ja(a.value,e,o,n,i));continue}if(ca(c)){const t=`=${l}`;let a=Object.prototype.hasOwnProperty.call(c.options,t)?c.options[t]:void 0;if(!a){if(!Intl.PluralRules)throw new xa('Intl.PluralRules is not available in this environment.\nTry polyfilling it using "@formatjs/intl-pluralrules"\n',Ea.MISSING_INTL_API,r);const t="bigint"==typeof l?Number(l):l,n=o.getPluralRules(e,{type:c.pluralType}).select(t-(c.offset||0));a=(Object.prototype.hasOwnProperty.call(c.options,n)?c.options[n]:void 0)||c.options.other}if(!a)throw new Aa(c.value,l,Object.keys(c.options),r);const u="bigint"==typeof l?Number(l):l;s.push(...ja(a.value,e,o,n,i,u-(c.offset||0)));continue}}}return(l=s).length<2?l:l.reduce((t,e)=>{const o=t[t.length-1];return o&&o.type===za.literal&&e.type===za.literal?o.value+=e.value:t.push(e),t},[]);var l}function Na(t,e){return e?Object.keys(t).reduce((o,n)=>{var i,a;return o[n]=(i=t[n],(a=e[n])?ee(ee(ee({},i),a),Object.keys(i).reduce((t,e)=>(t[e]=ee(ee({},i[e]),a[e]),t),{})):i),o},ee({},t)):t}function Oa(t){return{create:()=>({get:e=>t[e],set(e,o){t[e]=o}})}}var Ba,Da,Ha,La,Ra,Ua,Va,Fa,Ka,Ga,qa,Ya,Wa,Xa,Za,Ja,Qa,tr,er,or,nr,ir,ar,rr,sr,lr,cr,ur,dr,hr,pr,mr,fr,_r,gr,vr,yr,br,wr,kr,Cr,$r,Er,xr,Ar,Sr,Tr,zr,Mr,Ir,Pr,jr,Nr,Or,Br,Dr,Hr,Lr,Rr,Ur,Vr,Fr,Kr,Gr,qr,Yr,Wr,Xr,Zr,Jr,Qr,ts,es,os,ns,is,as,rs,ss,ls,cs,us,ds,hs,ps,ms,fs,_s,gs,vs,ys,bs,ws,ks,Cs,$s,Es,xs,As,Ss,Ts,zs,Ms,Is,Ps,js,Ns,Os,Bs,Ds,Hs=kt(()=>{Pi(),wa(),oe(),ka(),Ia(),Ea=/* @__PURE__ */function(t){return t.MISSING_VALUE="MISSING_VALUE",t.INVALID_VALUE="INVALID_VALUE",t.MISSING_INTL_API="MISSING_INTL_API",t}({}),xa=class extends Error{constructor(t,e,o){super(t),this.code=e,this.originalMessage=o}toString(){return`[formatjs Error: ${this.code}] ${this.message}`}},Aa=class extends xa{constructor(t,e,o,n){super(`Invalid values for "${t}": "${e}". Options are "${Object.keys(o).join('", "')}"`,Ea.INVALID_VALUE,n)}},Sa=class extends xa{constructor(t,e,o){super(`Value for "${t}" must be of type ${e}`,Ea.INVALID_VALUE,o)}},Ta=class extends xa{constructor(t,e){super(`The intl string context variable "${t}" was not provided to the string "${e}"`,Ea.MISSING_VALUE,e)}},za=/* @__PURE__ */function(t){return t[t.literal=0]="literal",t[t.object=1]="object",t}({}),$a=class t{constructor(e,o=t.defaultLocale,n,i){if(this.formatterCache={number:{},dateTime:{},pluralRules:{}},this.format=t=>{const e=this.formatToParts(t);if(1===e.length)return e[0].value;const o=e.reduce((t,e)=>(t.length&&e.type===za.literal&&"string"==typeof t[t.length-1]?t[t.length-1]+=e.value:t.push(e.value),t),[]);return o.length<=1?o[0]||"":o},this.formatToParts=t=>ja(this.ast,this.locales,this.formatters,this.formats,t,void 0,this.message),this.resolvedOptions=()=>{var t;return{locale:(null===(t=this.resolvedLocale)||void 0===t?void 0:t.toString())||Intl.NumberFormat.supportedLocalesOf(this.locales)[0]}},this.getAst=()=>this.ast,this.locales=o,this.resolvedLocale=t.resolveLocale(o),"string"==typeof e){if(this.message=e,!t.__parse)throw new TypeError("IntlMessageFormat.__parse must be set to process `message` of type `string`");const o=i||{},n=Ca({},(function(t){if(null==t)throw new TypeError("Cannot destructure "+t)}(o),o));this.ast=t.__parse(e,ee(ee({},n),{},{locale:this.resolvedLocale}))}else this.ast=e;if(!Array.isArray(this.ast))throw new TypeError("A message must be provided as a String or AST.");this.formats=Na(t.formats,n),this.formatters=i&&i.formatters||function(t={number:{},dateTime:{},pluralRules:{}}){return{getNumberFormat:bi((...t)=>new Intl.NumberFormat(...t),{cache:Oa(t.number),strategy:gi.variadic}),getDateTimeFormat:bi((...t)=>new Intl.DateTimeFormat(...t),{cache:Oa(t.dateTime),strategy:gi.variadic}),getPluralRules:bi((...t)=>new Intl.PluralRules(...t),{cache:Oa(t.pluralRules),strategy:gi.variadic})}}(this.formatterCache)}static get defaultLocale(){return t.memoizedDefaultLocale||(t.memoizedDefaultLocale=(new Intl.NumberFormat).resolvedOptions().locale),t.memoizedDefaultLocale}},$a.memoizedDefaultLocale=null,$a.resolveLocale=t=>{if(void 0===Intl.Locale)return;const e=Intl.NumberFormat.supportedLocalesOf(t);return e.length>0?new Intl.Locale(e[0]):new Intl.Locale("string"==typeof t?t:t[0])},$a.__parse=ba,$a.formats={number:{integer:{maximumFractionDigits:0},currency:{style:"currency"},percent:{style:"percent"}},date:{short:{month:"numeric",day:"numeric",year:"2-digit"},medium:{month:"short",day:"numeric",year:"numeric"},long:{month:"long",day:"numeric",year:"numeric"},full:{weekday:"long",month:"long",day:"numeric",year:"numeric"}},time:{short:{hour:"numeric",minute:"numeric"},medium:{hour:"numeric",minute:"numeric",second:"numeric"},long:{hour:"numeric",minute:"numeric",second:"numeric",timeZoneName:"short"},full:{hour:"numeric",minute:"numeric",second:"numeric",timeZoneName:"short"}}},Ma=$a}),Ls=/* @__PURE__ */$t({card:()=>Ba,default:()=>La,editor:()=>Da,migration:()=>Ha}),Rs=kt(()=>{La={card:Ba={not_found:"Entity not found"},editor:Da={badge:{template:{data:{content:"Content",label:"Label"},data_description:{area:"Used in templates",entity:"Used in templates and interactions"}}},card:{"alarm-control-panel":{data:{states:"Available states"},selector:{states:{options:{armed_away:"Arm away",armed_custom_bypass:"Custom bypass",armed_home:"Arm home",armed_night:"Arm night",armed_vacation:"Arm vacation"}}}},chips:{data:{alignment:"Alignment"}},climate:{data:{hvac_modes:"HVAC Modes",show_temperature_control:"Temperature control?"},selector:{hvac_modes:{options:{auto:"Auto",cool:"Cool",dry:"Dry",fan_only:"Fan only",heat:"Heat",heat_cool:"Heat/Cool",off:"Off"}}}},cover:{data:{show_buttons_control:"Control buttons?",show_position_control:"Position control?",show_tilt_position_control:"Tilt control?"}},empty:{no_config_options:"This card has no config options."},fan:{data:{show_direction_control:"Direction control?",show_oscillate_control:"Oscillate control?",show_percentage_control:"Percentage control?"}},generic:{data:{area:"Area",collapsible_controls:"Collapse controls when off",color:"Color",content_info:"Content",fill_container:"Fill container",icon_animation:"Animate icon when active?",icon_color:"Icon color",icon_type:"Icon type",layout:"Layout",picture:"Picture",primary_info:"Primary information",secondary_info:"Secondary information",use_entity_picture:"Use entity picture?"},data_description:{picture:"If set, it will replace the icon."},sections:{badge:{name:"Badge"},content:{name:"Content"},context:{name:"Context"},features:{name:"Features"},interactions:{name:"Interactions"},layout:{name:"Layout"}},selector:{alignment:{options:{center:"Center",default:"Default alignment",end:"End",justify:"Justify",start:"Start"}},icon_type:{options:{default:"Default type","entity-picture":"Entity picture",icon:"Icon",none:"None"}},info:{options:{default:"Default information","last-changed":"Last Changed","last-updated":"Last Updated",name:"Name",none:"None",state:"State"}},layout:{options:{default:"Default layout",horizontal:"Horizontal layout",vertical:"Vertical layout"}}}},humidifier:{data:{show_target_humidity_control:"Humidity control?"}},"legacy-template":{data:{badge_color:"Badge color",badge_icon:"Badge icon",multiline_secondary:"Allow multiline secondary information",primary:"Primary information",secondary:"Secondary information"},data_description:{entity:"Used in templates and interactions"}},light:{data:{show_brightness_control:"Brightness control?",show_color_control:"Color control?",show_color_temp_control:"Color temperature control?",use_light_color:"Use light color"}},lock:{lock:"Lock",open:"Open",unlock:"Unlock"},"media-player":{data:{media_controls:"Media controls",show_volume_level:"Show volume level",use_media_artwork:"Use media artwork",use_media_info:"Use media info",volume_controls:"Volume controls"},selector:{media_controls:{options:{next:"Next track",on_off:"Turn on/off",play_pause_stop:"Play/pause/stop",previous:"Previous track",repeat:"Repeat mode",shuffle:"Shuffle"}},volume_controls:{options:{volume_buttons:"Volume buttons",volume_mute:"Mute",volume_set:"Volume level"}}}},number:{data:{display_mode:"Display Mode"},selector:{display_mode:{options:{buttons:"Buttons",default:"Default (slider)",slider:"Slider"}}}},template:{data:{area:"Area",badge_color:"Badge color",badge_icon:"Badge icon",badge_text:"Badge text",content:"Content",content_layout:"Content layout",features_position:"Features position",icon_double_tap_action:"Icon double tap behavior",icon_hold_action:"Icon hold behavior",icon_tap_action:"Icon tap behavior",multiline_secondary:"Allow multiline secondary information",primary:"Primary information",secondary:"Secondary information"},data_description:{area:"Used in templates and features",badge_text:"If set, it will replace the icon.",entity:"Used in templates, interactions and features",multiline_secondary:"The card may be taller to fit the text and will not always align with the grid system."},selector:{content_layout:{options:{horizontal:"Horizontal",vertical:"Vertical"}},features_position:{options:{bottom:"Bottom",inline:"Inline"},options_description:{bottom:"Displays all features stacked",inline:"Displays features in two columns, starting next to the name"}}}},title:{data:{alignment:"Alignment",subtitle:"Subtitle",subtitle_tap_action:"Subtitle tap action",title:"Title",title_tap_action:"Title tap action"}},update:{data:{show_buttons_control:"Control buttons?"}},vacuum:{data:{commands:"Commands"},selector:{commands:{options:{clean_spot:"Clean spot",locate:"Locate",on_off:"Turn on/off",return_home:"Return home",start_pause:"Start/pause",stop:"Stop"}}}},weather:{data:{show_conditions:"Conditions?",show_temperature:"Temperature?"}}},chip:{"chip-picker":{add:"Add chip",chips:"Chips",clear:"Clear",edit:"Edit",select:"Select chip",types:{action:"Action","alarm-control-panel":"Alarm",back:"Back",conditional:"Conditional",entity:"Entity",light:"Light",menu:"Menu",quickbar:"Quickbar",spacer:"Spacer",template:"Template",weather:"Weather"}},conditional:{chip:"Chip"},sub_element_editor:{title:"Chip editor"}}},migration:Ha={description:"Your card’s configuration has been migrated to the new version. You can find more information about the changes in {link}.",ok:"Ok",post:"the GitHub post",revert:"Revert",title:"Card updated"}}}),Us=/* @__PURE__ */$t({card:()=>Ra,default:()=>Va,editor:()=>Ua}),Vs=kt(()=>{Va={card:Ra={not_found:"لم يتم العثور على الكيان"},editor:Ua={badge:{template:{data:{content:"المحتوى",label:"التسمية"}}},card:{"alarm-control-panel":{data:{states:"الحالات المتاحة"},selector:{states:{options:{armed_away:"تفعيل (وضع المغادرة)",armed_custom_bypass:"تجاوز مخصص",armed_home:"تفعيل (وضع المنزل)",armed_night:"تفعيل بالليل",armed_vacation:"Arm vacation"}}}},chips:{data:{alignment:"محاذاة"}},climate:{data:{hvac_modes:"أوضاع HVAC",show_temperature_control:"التحكم في درجة الحرارة؟"}},cover:{data:{show_buttons_control:"أزرار التحكم؟",show_position_control:"التحكم في الموقع؟",show_tilt_position_control:"التحكم في الإمالة؟"}},empty:{no_config_options:"لا تحتوي هذه البطاقة على خيارات التكوين."},fan:{data:{show_direction_control:"التحكم بالإتجاه؟",show_oscillate_control:"التحكم في التذبذب؟",show_percentage_control:"التحكم في النسبة المئوية؟"}},generic:{data:{collapsible_controls:"تصغير عناصر التحكم عند الإيقاف",color:"اللون",content_info:"المحتوى",fill_container:"ملئ الحاوية",icon_animation:"تحريك الرمز عندما يكون نشطًا؟",icon_color:"لون الأيقونة",icon_type:"نوع الأيقونة",layout:"التخطيط",primary_info:"المعلومات الأساسية",secondary_info:"المعلومات الفرعية",use_entity_picture:"استخدم صورة الكيان؟"},selector:{alignment:{options:{center:"توسيط",default:"المحاذاة الافتراضية",end:"نهاية",justify:"مساواة",start:"بداية"}},icon_type:{options:{default:"النوع افتراضي","entity-picture":"صورة الكيان",icon:"أيقونة",none:"لا شئ"}},info:{options:{default:"المعلومات الافتراضية","last-changed":"آخر تغيير","last-updated":"آخر تحديث",name:"الإسم",none:"لا شئ",state:"الحالة"}},layout:{options:{default:"تخطيط افتراضي",horizontal:"تخطيط أفقي",vertical:"تخطيط رأسي"}}}},humidifier:{data:{show_target_humidity_control:"التحكم في الرطوبة؟?"}},"legacy-template":{data:{badge_color:"لون الشارة",badge_icon:"أيقونة الشارة",multiline_secondary:"متعدد الأسطر الثانوية؟",primary:"المعلومات الأساسية",secondary:"المعلومات الثانوية"}},light:{data:{show_brightness_control:"التحكم في السطوع؟",show_color_control:"التحكم في اللون؟",show_color_temp_control:"التحكم في درجة حرارة اللون؟",use_light_color:"استخدم لون فاتح"}},lock:{lock:"مقفل",open:"مفتوح",unlock:"إلغاء قفل"},"media-player":{data:{media_controls:"التحكم في الوسائط",show_volume_level:"إظهار مستوى الصوت",use_media_artwork:"استخدم صورة الوسائط",use_media_info:"استخدم معلومات الوسائط",volume_controls:"التحكم في الصوت"},selector:{media_controls:{options:{next:"التالي",on_off:"تشغيل/إيقاف",play_pause_stop:"تشغيل/إيقاف مؤقت/إيقاف",previous:"السابق",repeat:"وضع التكرار",shuffle:"خلط"}},volume_controls:{options:{volume_buttons:"أزرار الصوت",volume_mute:"كتم",volume_set:"مستوى الصوت"}}}},number:{data:{display_mode:"وضع العرض"},selector:{display_mode:{options:{buttons:"الأزرار",default:"الافتراضي(سحب)",slider:"سحب"}}}},template:{data:{badge_color:"لون الشارة",badge_icon:"أيقونة الشارة",content:"المحتوى",content_layout:"تخطيط المحتوى",features_position:"موضع الميزات",icon_double_tap_action:"سلوك النقر المزدوج للأيقونة",icon_hold_action:"سلوك النقر المطول للأيقونة",icon_tap_action:"سلوك النقر على الأيقونة",multiline_secondary:"متعدد الأسطر الثانوية؟",primary:"المعلومات الأساسية",secondary:"المعلومات الثانوية"},selector:{content_layout:{options:{horizontal:"أفقي",vertical:"عمودي"}},features_position:{options:{bottom:"اسفل",inline:"مضمن"},options_description:{bottom:"يعرض جميع الميزات المكدسة",inline:"يعرض الميزة الأولى فقط"}}}},title:{data:{subtitle:"العنوان الفرعي",subtitle_tap_action:"إجراء النقر على العنوان الفرعي",title:"العنوان",title_tap_action:"إجراء النقر على العنوان"}},update:{data:{show_buttons_control:"أزرار التحكم؟"}},vacuum:{data:{commands:"الاوامر"},selector:{commands:{options:{clean_spot:"بقعة نظيفة",locate:"تحديد الموقع",on_off:"تشغيل/إيقاف",return_home:"العودة للرئيسية",start_pause:"بدء/إيقاف مؤقت",stop:"إيقاف"}}}},weather:{data:{show_conditions:"الأحوال الجوية؟",show_temperature:"الطقس؟"}}},chip:{"chip-picker":{add:"أضف رقاقة",chips:"رقاقات",clear:"مسح",edit:"تعديل",select:"اختر الرقاقة",types:{action:"إجراء","alarm-control-panel":"تنبيه",back:"رجوع",conditional:"مشروط",entity:"الكيان",light:"مظيء",menu:"القائمة",quickbar:"تبويب سريع",spacer:"مساحة",template:"قالب",weather:"الطقس"}},conditional:{chip:"رقاقة"},sub_element_editor:{title:"محرر الرقاقة"}}}}}),Fs=/* @__PURE__ */$t({default:()=>Ka,editor:()=>Fa}),Ks=kt(()=>{Ka={editor:Fa={badge:{template:{data:{content:"Съдържание"}}},card:{"alarm-control-panel":{data:{states:"Налични състояния"},selector:{states:{options:{armed_away:"Под охрана",armed_custom_bypass:"Потребителски байпас",armed_home:"Под охрана - вкъщи",armed_night:"Под охрана - нощ",armed_vacation:"Под охрана - ваканция"}}}},chips:{data:{alignment:"Подравняване"}},climate:{data:{hvac_modes:"HVAC Режими",show_temperature_control:"Контрол на температурата?"},selector:{hvac_modes:{options:{cool:"Охлаждане",dry:"Изсушаване",fan_only:"Вентилация",heat:"Отопление",heat_cool:"Отопление / Охлаждане",off:"Изключено"}}}},cover:{data:{show_buttons_control:"Контролни бутони?",show_position_control:"Контрол на позицията?",show_tilt_position_control:"Контрол на наклона?"}},fan:{data:{show_oscillate_control:"Контрол на трептенето?",show_percentage_control:"Процентов контрол?"}},generic:{data:{collapsible_controls:"Свий контролите при изключен",content_info:"Съдържание",fill_container:"Изпълване на контейнера",icon_animation:"Анимирай иконата при активен?",icon_color:"Цвят на икона",icon_type:"Тип на икона",layout:"Оформление",primary_info:"Първостепенна информация",secondary_info:"Второстепенна информация",use_entity_picture:"Използвай снимката на обекта?"},selector:{alignment:{options:{center:"Център",default:"Основно подравняване",end:"Край",justify:"Подравнен",start:"Старт"}},icon_type:{options:{default:"Основен тип","entity-picture":"Картина на обекта",icon:"Икона",none:"Липсва"}},info:{options:{default:"Основна информация","last-changed":"Последно Променен","last-updated":"Последно Актуализиран",name:"Име",none:"Липсва",state:"Състояние"}},layout:{options:{default:"Основно оформление",horizontal:"Хоризонтално оформление",vertical:"Вертикално оформление"}}}},humidifier:{data:{show_target_humidity_control:"Контрол на влажността?"}},"legacy-template":{data:{badge_color:"Цвят на значка",badge_icon:"Икона на значка",multiline_secondary:"Много-редова второстепенна информация?",primary:"Първостепенна информация",secondary:"Второстепенна информация"}},light:{data:{show_brightness_control:"Контрол на яркостта?",show_color_control:"Контрол на цвета?",show_color_temp_control:"Контрол на температурата?",use_light_color:"Използвай цвета на светлината"}},lock:{lock:"Заключен",open:"Отворен",unlock:"Отключен"},"media-player":{data:{media_controls:"Контрол на Медиата",show_volume_level:"Покажи контрола за звук",use_media_artwork:"Използвай визуалните детайли от медията",use_media_info:"Използвай информация от медията",volume_controls:"Контрол на звука"},selector:{media_controls:{options:{next:"Следващ",on_off:"Вкл./Изкл.",play_pause_stop:"Пусни/пауза/стоп",previous:"Предишен",repeat:"Повтаряне",shuffle:"Разбъркано"}},volume_controls:{options:{volume_buttons:"Бутони за звук",volume_mute:"Заглуши",volume_set:"Ниво на звука"}}}},template:{data:{badge_color:"Цвят на значка",badge_icon:"Икона на значка",content:"Съдържание",content_layout:"Оформление на съдържанието",features_position:"Позиция на функциите",icon_double_tap_action:"Поведение при двойно докосване на иконата",icon_hold_action:"Поведение при задържане на икона",icon_tap_action:"Поведение на докосване на иконата",multiline_secondary:"Много-редова второстепенна информация?",primary:"Първостепенна информация",secondary:"Второстепенна информация"},selector:{content_layout:{options:{horizontal:"Хоризонтално",vertical:"Вертикално"}},features_position:{options:{bottom:"Долу",inline:"Вградени"},options_description:{bottom:"Показва всички функции подредени"}}}},title:{data:{subtitle:"Подзаглавие",title:"Заглавие"}},update:{data:{show_buttons_control:"Контролни бутони?"}},vacuum:{data:{commands:"Конади"},selector:{commands:{options:{clean_spot:"Чисто място",locate:"Намерете",on_off:"Вкл./Изкл.",return_home:"Връщане вкъщи",start_pause:"Старт/Пауза",stop:"Стоп"}}}},weather:{data:{show_conditions:"Условия?",show_temperature:"Температура?"}}},chip:{"chip-picker":{add:"Добави чип",chips:"Чипове",clear:"Изчисти",edit:"Редактирай",select:"Избери чип",types:{action:"Действия","alarm-control-panel":"Аларма",back:"Назад",conditional:"Условни",entity:"Обект",light:"Осветление",menu:"Меню",template:"Шаблон",weather:"Време"}},conditional:{chip:"Чип"},sub_element_editor:{title:"Чип редактор"}}}}}),Gs=/* @__PURE__ */$t({card:()=>Ga,default:()=>Ya,editor:()=>qa}),qs=kt(()=>{Ya={card:Ga={not_found:"No s'ha trobat l'entitat"},editor:qa={badge:{template:{data:{content:"Contingut",label:"Etiqueta"}}},card:{"alarm-control-panel":{data:{states:"Estats disponibles"},selector:{states:{options:{armed_away:"Activa, a fora",armed_custom_bypass:"Bypass personalitzat",armed_home:"Activa, a casa",armed_night:"Activa, nit",armed_vacation:"Activa, mode vacances"}}}},chips:{data:{alignment:"Alineació"}},climate:{data:{hvac_modes:"Modes HVAC",show_temperature_control:"Control de temperatura?"},selector:{hvac_modes:{options:{auto:"Auto",cool:"Refreda",dry:"Asseca",fan_only:"Només ventilador",heat:"Escalfa",heat_cool:"Escalfa/Refreda",off:"OFF"}}}},cover:{data:{show_buttons_control:"Botons de control?",show_position_control:"Control de posició?",show_tilt_position_control:"Control d'inclinació?"}},fan:{data:{show_oscillate_control:"Control d'oscil·lació?",show_percentage_control:"Control de percentatge?"}},generic:{data:{collapsible_controls:"Amaga els controls en desactivar",color:"Color",content_info:"Contingut",fill_container:"Emplena el contenidor",icon_animation:"Animar icona en activar?",icon_color:"Color d'icona",icon_type:"Tipus d'icona",layout:"Distribució",primary_info:"Informació primaria",secondary_info:"Informació secundaria",use_entity_picture:"Fer servir la imatge de l'entitat?"},selector:{alignment:{options:{center:"Centre",default:"Alineació per defecte",end:"Final",justify:"Justifica",start:"Inici"}},icon_type:{options:{default:"Tipus per defecte","entity-picture":"Entitat d'imatge",icon:"Icona",none:"Cap"}},info:{options:{default:"Informació per defecte","last-changed":"Últim Canvi","last-updated":"Última Actualització",name:"Nom",none:"Cap",state:"Estat"}},layout:{options:{default:"Distribució per defecte",horizontal:"Distribució horitzontal",vertical:"Distribució vertical"}}}},humidifier:{data:{show_target_humidity_control:"Control d'humitat?"}},"legacy-template":{data:{badge_color:"Color de la insígnia",badge_icon:"Icona de la insígnia",multiline_secondary:"Secundaria en varies línies?",primary:"Informació primaria",secondary:"Informació secundaria"}},light:{data:{show_brightness_control:"Control de brillantor?",show_color_control:"Control de color?",show_color_temp_control:"Control de la temperatura del color?",use_light_color:"Fes servir el color del llum"}},lock:{lock:"Bloqueja",open:"Obri",unlock:"Desbloqueja"},"media-player":{data:{media_controls:"Controls multimèdia",show_volume_level:"Mostra el nivell de volum",use_media_artwork:"Fes servir l'art multimèdia",use_media_info:"Empra la informació multimèdia",volume_controls:"Controls de volum"},selector:{media_controls:{options:{next:"Pista següent",on_off:"Engegar/Apagar",play_pause_stop:"Reproduïr/Pausar/Detindre",previous:"Pista anterior",repeat:"Mode de repetició",shuffle:"Mesclar"}},volume_controls:{options:{volume_buttons:"Botons de volum",volume_mute:"Silenci",volume_set:"Nivell de volum"}}}},number:{data:{display_mode:"Mode de visualització"},selector:{display_mode:{options:{buttons:"Botons",default:"Per defecte (lliscant)",slider:"Lliscant"}}}},template:{data:{badge_color:"Color de la insígnia",badge_icon:"Icona de la insígnia",content:"Contingut",content_layout:"Disseny de contingut",features_position:"Posició dels extres",icon_double_tap_action:"Comportament del doble clic d'icona",icon_hold_action:"Comportament en mantenir la icona premuda",icon_tap_action:"Comportament en tocar la icona",multiline_secondary:"Secundaria en varies línies?",primary:"Informació primaria",secondary:"Informació secundaria"},selector:{content_layout:{options:{horizontal:"Horitzontal",vertical:"Vertical"}},features_position:{options:{bottom:"Inferior",inline:"En línia"},options_description:{bottom:"Mostra tots els extres apilats",inline:"Mostra les característiques en dues columnes, primer al costat del nom"}}}},title:{data:{subtitle:"Subtítol",subtitle_tap_action:"Acció en tocar el subtítol",title:"Títol",title_tap_action:"Acció en tocar el títol"}},update:{data:{show_buttons_control:"Botons de control?"}},vacuum:{data:{commands:"Comandaments"},selector:{commands:{options:{clean_spot:"Neteja zona",locate:"Localitza",on_off:"Engegar/Apagar",return_home:"Torna a casa",start_pause:"Inicia/pausa",stop:"Atura"}}}},weather:{data:{show_conditions:"Condicions?",show_temperature:"Temperatura?"}}},chip:{"chip-picker":{add:"Afegir xip",chips:"Xips",clear:"Buidar",edit:"Editar",select:"Seleccionar chip",types:{action:"Acció","alarm-control-panel":"Alarma",back:"Tornar",conditional:"Condicional",entity:"Entitat",light:"Llum",menu:"Menú",spacer:"Espai",template:"Plantilla",weather:"Oratge"}},conditional:{chip:"Xip"},sub_element_editor:{title:"Editor de xips"}}}}}),Ys=/* @__PURE__ */$t({card:()=>Wa,default:()=>Za,editor:()=>Xa}),Ws=kt(()=>{Za={card:Wa={not_found:"Entita nebyla nalezena"},editor:Xa={badge:{template:{data:{content:"Obsah"}}},card:{"alarm-control-panel":{data:{states:"Dostupné režimy"},selector:{states:{options:{armed_away:"Zapnout Pryč",armed_custom_bypass:"Vlastní překlenutí",armed_home:"Zapnout Doma",armed_night:"Zapnout Noc",armed_vacation:"Zapnout Dovolená"}}}},chips:{data:{alignment:"Zarovnání"}},climate:{data:{hvac_modes:"Režimy HVAC",show_temperature_control:"Ovládání teploty?"},selector:{hvac_modes:{options:{auto:"Automaticky",cool:"Chlazení",dry:"Vysoušení",fan_only:"Jen ventilátor",heat:"Vytápění",heat_cool:"Vytápění/Chlazení",off:"Vypnuto"}}}},cover:{data:{show_buttons_control:"Zobrazit ovládací tlačítka?",show_position_control:"Zobrazit ovládání polohy?",show_tilt_position_control:"Zobrazit ovládání náklonu?"}},fan:{data:{show_oscillate_control:"Ovládání oscilaceM",show_percentage_control:"Ovládání v procentech?"}},generic:{data:{collapsible_controls:"Pokud je vypnuto, skrýt ovládací prvky",content_info:"Obsah",fill_container:"Vyplnit prostor",icon_animation:"Pokud je aktivní, animovat ikonu?",icon_color:"Barva ikony",icon_type:"Typ ikony",layout:"Rozložení",primary_info:"Primární informace",secondary_info:"Sekundární informace",use_entity_picture:"Použít ikonu entity?"},selector:{alignment:{options:{center:"Na střed",default:"Výchozí zarovnání",end:"Na konec",justify:"Do bloku",start:"Na začátek"}},icon_type:{options:{default:"Výchozí typ","entity-picture":"Ikona entity",icon:"Ikona",none:"Nic"}},info:{options:{default:"Výchozí informace","last-changed":"Poslední změna","last-updated":"Poslední aktualizace",name:"Název",none:"Nic",state:"Stav"}},layout:{options:{default:"Výchozí rozložení",horizontal:"Vodorovné rozložení",vertical:"Svislé rozložení"}}}},humidifier:{data:{show_target_humidity_control:"Ovládání vlhkosti?"}},"legacy-template":{data:{badge_color:"Barva odznaku",badge_icon:"Ikona odznaku",multiline_secondary:"Víceřádková sekundární informace?",primary:"Primární informace",secondary:"Sekundární informace"}},light:{data:{show_brightness_control:"Ovládání jasu?",show_color_control:"Ovládání barvy světla?",show_color_temp_control:"Ovládání teploty světla?",use_light_color:"Ikona podle barvy světla?"}},lock:{lock:"Zamčeno",open:"Otevřeno",unlock:"Odemčeno"},"media-player":{data:{media_controls:"Ovládání médií",show_volume_level:"Zobrazit úroveň hlasitosti",use_media_artwork:"Použít artwork z média",use_media_info:"Použít informace z média",volume_controls:"Ovládání hlasitosti"},selector:{media_controls:{options:{next:"Další stopa",on_off:"Zapnout/Vypnout",play_pause_stop:"Přehrát/Pauza/Zastavit",previous:"Předchozí stopa",repeat:"Režim opakování",shuffle:"Zamíchat"}},volume_controls:{options:{volume_buttons:"Tlačítka hlasitosti",volume_mute:"Ztlumit",volume_set:"Úroveň hlasitosti"}}}},number:{data:{display_mode:"Režim zobrazení"},selector:{display_mode:{options:{buttons:"Tlačítka",default:"Výchozí (posuvník)",slider:"Posuvník"}}}},template:{data:{badge_color:"Barva odznaku",badge_icon:"Ikona odznaku",content:"Obsah",content_layout:"Rozložení obsahu",features_position:"Pozice funkcí",icon_double_tap_action:"Chování při dvojitém poklepání na ikonu",icon_hold_action:"Chování při podržení ikony",icon_tap_action:"Chování při klepnutí na ikonu",multiline_secondary:"Víceřádková sekundární informace?",primary:"Primární informace",secondary:"Sekundární informace"},selector:{content_layout:{options:{horizontal:"Horizontálně",vertical:"Vertikálně"}},features_position:{options:{bottom:"Dole",inline:"Vložené"},options_description:{bottom:"Zobrazí všechny prvky naskládané",inline:"Zobrazuje vlastnosti ve dvou sloupcích, počínaje vedle názvu"}}}},title:{data:{subtitle:"Popis",subtitle_tap_action:"Akce při klepnutí na popis",title:"Nadpis",title_tap_action:"Akce při klepnutí na nadpis"}},update:{data:{show_buttons_control:"Zobrazit ovládací tlačítka?"}},vacuum:{data:{commands:"Příkazy"},selector:{commands:{options:{clean_spot:"Uklidit místo",locate:"Lokalizovat",on_off:"Zapnout/Vypnout",return_home:"Návrat domů",start_pause:"Spustit/Pozastavit",stop:"Zastavit"}}}},weather:{data:{show_conditions:"Zobrazit podmínky?",show_temperature:"Zobrazit teplotu?"}}},chip:{"chip-picker":{add:"Přidat tlačítko",chips:"Tlačítka",clear:"Vymazat",edit:"Upravit",select:"Vybrat tlačítko",types:{action:"Akce","alarm-control-panel":"Alarm",back:"Zpět",conditional:"Podmínka",entity:"Entita",light:"Světlo",menu:"Menu",spacer:"Mezera",template:"Šablona",weather:"Počasí"}},conditional:{chip:"Tlačítko"},sub_element_editor:{title:"Editor tlačítek"}}}}}),Xs=/* @__PURE__ */$t({card:()=>Ja,default:()=>tr,editor:()=>Qa}),Zs=kt(()=>{tr={card:Ja={not_found:"Enhed ikke fundet"},editor:Qa={badge:{template:{data:{content:"Indhold",label:"Label"}}},card:{"alarm-control-panel":{data:{states:"Tilgængelige tilstande"},selector:{states:{options:{armed_away:"Tilkobl ude",armed_custom_bypass:"Brugerdefineret bypass",armed_home:"Tilkobl hjemme",armed_night:"Tilkoblet nat",armed_vacation:"Tilkobl ferie"}}}},chips:{data:{alignment:"Justering"}},climate:{data:{hvac_modes:"HVAC-tilstande",show_temperature_control:"Temperaturkontrol?"},selector:{hvac_modes:{options:{auto:"Auto",cool:"Afkøling",dry:"Tørring",fan_only:"Kun blæser",heat:"Opvarmning",heat_cool:"Opvarm/køl",off:"Fra"}}}},cover:{data:{show_buttons_control:"Betjeningsknapper?",show_position_control:"Positionskontrol?",show_tilt_position_control:"Tiltkontrol?"}},fan:{data:{show_oscillate_control:"Oscillationskontrol?",show_percentage_control:"Procentkontrol?"}},generic:{data:{collapsible_controls:"Skjul kontroller når slukket",color:"Farve",content_info:"Indhold",fill_container:"Fyld container",icon_animation:"Animér ikon når aktiv?",icon_color:"Ikon farve",icon_type:"Ikon type",layout:"Layout",primary_info:"Primær information",secondary_info:"Sekundær information",use_entity_picture:"Brug enhedsbillede?"},selector:{alignment:{options:{center:"Centrer",default:"Standard justering",end:"Slut",justify:"Lige margener",start:"Start"}},icon_type:{options:{default:"Standard type","entity-picture":"Enhedsbillede",icon:"Ikon",none:"Ingen"}},info:{options:{default:"Standard information","last-changed":"Sidst ændret","last-updated":"Sidst opdateret",name:"Navn",none:"Ingen",state:"Status"}},layout:{options:{default:"Standard layout",horizontal:"Horisontal layout",vertical:"Vertikal layout"}}}},humidifier:{data:{show_target_humidity_control:"Luftfugtighedskontrol?"}},"legacy-template":{data:{badge_color:"Badge farve",badge_icon:"Badge ikon",multiline_secondary:"Multi-linje sekundær?",primary:"Primær information",secondary:"Sekundær information"}},light:{data:{show_brightness_control:"Lysstyrkekontrol?",show_color_control:"Farvekontrol?",show_color_temp_control:"Temperaturfarvekontrol?",use_light_color:"Brug lysfarve"}},lock:{lock:"Lås",open:"Åben",unlock:"Lås op"},"media-player":{data:{media_controls:"Mediekontrol",show_volume_level:"Vis lydstyrke",use_media_artwork:"Brug mediebilleder",use_media_info:"Brug medieinformation",volume_controls:"Lydstyrkekontrol"},selector:{media_controls:{options:{next:"Næste nummer",on_off:"Tænd/Sluk",play_pause_stop:"Afspil/Pause/Stop",previous:"Forrige nummer",repeat:"Gentagelsestilstand",shuffle:"Bland"}},volume_controls:{options:{volume_buttons:"Lydstyrkeknapper",volume_mute:"Lydløs",volume_set:"Lydstyrke"}}}},number:{data:{display_mode:"Visningstilstand"},selector:{display_mode:{options:{buttons:"Knapper",default:"Standard (slider)",slider:"Slider"}}}},template:{data:{badge_color:"Badge farve",badge_icon:"Badge ikon",content:"Indhold",content_layout:"Indholdslayout",features_position:"Placering af funktioner",icon_double_tap_action:"Ikonets adfærd ved dobbelttryk",icon_hold_action:"Ikonets adfærd ved konstant tryk",icon_tap_action:"Adfærd for tryk på ikon",multiline_secondary:"Multi-linje sekundær?",primary:"Primær information",secondary:"Sekundær information"},selector:{content_layout:{options:{horizontal:"Vandret",vertical:"Lodret"}},features_position:{options:{bottom:"Bund",inline:"Indlejret"},options_description:{bottom:"Viser alle egenskaber stablet",inline:"Viser funktioner i to kolonner, startende ved siden af navnet"}}}},title:{data:{subtitle:"Undertitel",subtitle_tap_action:"Undertitel tryk handling",title:"Titel",title_tap_action:"Title tryk handling"}},update:{data:{show_buttons_control:"Betjeningsknapper?"}},vacuum:{data:{commands:"Kommandoer"},selector:{commands:{options:{clean_spot:"Rengør område",locate:"Lokalisér",on_off:"Slå til/fra",return_home:"Retur til ladestation",start_pause:"Start/pause",stop:"Stop"}}}},weather:{data:{show_conditions:"Vejrforhold?",show_temperature:"Temperatur?"}}},chip:{"chip-picker":{add:"Tilføj chip",chips:"Chips",clear:"Nulstil",edit:"Rediger",select:"Vælg chip",types:{action:"Handling","alarm-control-panel":"Alarm",back:"Tilbage",conditional:"Betinget",entity:"Enhed",light:"Lys",menu:"Menu",spacer:"Afstand",template:"Skabelon",weather:"Vejr"}},conditional:{chip:"Chip"},sub_element_editor:{title:"Chip-editor"}}}}}),Js=/* @__PURE__ */$t({card:()=>er,default:()=>nr,editor:()=>or}),Qs=kt(()=>{nr={card:er={not_found:"Entität nicht gefunden"},editor:or={badge:{template:{data:{content:"Inhalt",label:"Beschriftung"}}},card:{"alarm-control-panel":{data:{states:"Verfügbare Zustände"},selector:{states:{options:{armed_away:"Aktivieren (Abwesend)",armed_custom_bypass:"Aktivieren (Mit Bypass)",armed_home:"Aktivieren (Zuhause)",armed_night:"Aktivieren (Nacht)",armed_vacation:"Aktivieren (Urlaub)"}}}},chips:{data:{alignment:"Ausrichtung"}},climate:{data:{hvac_modes:"HVAC-Modi",show_temperature_control:"Temperatursteuerung?"},selector:{hvac_modes:{options:{auto:"Auto",cool:"Kühlen",dry:"Entfeuchten",fan_only:"Nur Lüfter",heat:"Heizen",heat_cool:"Heizen/Kühlen",off:"Aus"}}}},cover:{data:{show_buttons_control:"Schaltflächensteuerung?",show_position_control:"Positionssteuerung?",show_tilt_position_control:"Winkelsteuerung?"}},empty:{no_config_options:"Diese Karte hat keine Optionen."},fan:{data:{show_direction_control:"Richtungssteuerung?",show_oscillate_control:"Oszillationssteuerung?",show_percentage_control:"Prozentuale Kontrolle?"}},generic:{data:{collapsible_controls:"Schieberegler einklappen, wenn aus",color:"Farbe",content_info:"Inhalt",fill_container:"Container ausfüllen",icon_animation:"Icon animieren, wenn aktiv?",icon_color:"Icon-Farbe",icon_type:"Icon-Typ",layout:"Layout",primary_info:"Primäre Information",secondary_info:"Sekundäre Information",use_entity_picture:"Entitätsbild verwenden?"},selector:{alignment:{options:{center:"Mitte",default:"Standard",end:"Ende",justify:"Ausrichten",start:"Anfang"}},icon_type:{options:{default:"Standard-Typ","entity-picture":"Entitätsbild",icon:"Icon",none:"Keines"}},info:{options:{default:"Standard-Information","last-changed":"Letzte Änderung","last-updated":"Letzte Aktualisierung",name:"Name",none:"Keine",state:"Zustand"}},layout:{options:{default:"Standard-Layout",horizontal:"Horizontales Layout",vertical:"Vertikales Layout"}}}},humidifier:{data:{show_target_humidity_control:"Luftfeuchtigkeitssteuerung?"}},"legacy-template":{data:{badge_color:"Badge-Farbe",badge_icon:"Badge-Icon",multiline_secondary:"Mehrzeilig sekundär?",primary:"Primäre Information",secondary:"Sekundäre Information"}},light:{data:{show_brightness_control:"Helligkeitsregelung?",show_color_control:"Farbsteuerung?",show_color_temp_control:"Farbtemperatursteuerung?",use_light_color:"Farbsteuerung verwenden"}},lock:{lock:"Verriegeln",open:"Öffnen",unlock:"Entriegeln"},"media-player":{data:{media_controls:"Mediensteuerung",show_volume_level:"Lautstärke-Level anzeigen",use_media_artwork:"Mediengrafik verwenden",use_media_info:"Medieninfos verwenden",volume_controls:"Lautstärkesteuerung"},selector:{media_controls:{options:{next:"Nächster Titel",on_off:"Ein/Aus",play_pause_stop:"Play/Pause/Stop",previous:"Vorheriger Titel",repeat:"Wiederholen",shuffle:"Zufällige Wiedergabe"}},volume_controls:{options:{volume_buttons:"Lautstärke-Buttons",volume_mute:"Stumm",volume_set:"Lautstärke-Level"}}}},number:{data:{display_mode:"Anzeigemodus"},selector:{display_mode:{options:{buttons:"Buttons",default:"Standard (Schieberegler)",slider:"Schieberegler"}}}},template:{data:{badge_color:"Badge-Farbe",badge_icon:"Badge-Icon",content:"Inhalt",content_layout:"Anordnung des Inhalts",features_position:"Position der Funktionen",icon_double_tap_action:"Verhalten bei Doppeltippen des Symbols",icon_hold_action:"Verhalten bei Festhalten des Symbols",icon_tap_action:"Verhalten bei Antippen des Symbols",multiline_secondary:"Mehrzeilig sekundär?",primary:"Primäre Information",secondary:"Sekundäre Information"},selector:{content_layout:{options:{horizontal:"Horizontal",vertical:"Vertikal"}},features_position:{options:{bottom:"Unterhalb",inline:"Seitlich"},options_description:{bottom:"Zeigt alle Funktionen gestapelt an",inline:"Zeigt Funktionen in zwei Spalten an, beginnend neben dem Namen."}}}},title:{data:{subtitle:"Untertitel",subtitle_tap_action:"Untertitel Tipp-Aktion",title:"Titel",title_tap_action:"Titel Tipp-Aktion"}},update:{data:{show_buttons_control:"Schaltflächensteuerung?"}},vacuum:{data:{commands:"Befehle"},selector:{commands:{options:{clean_spot:"Fleck reinigen",locate:"Lokalisieren",on_off:"An/Ausschalten",return_home:"Zur Basis zurückkehren",start_pause:"Start/Pause",stop:"Stoppen"}}}},weather:{data:{show_conditions:"Bedingungen?",show_temperature:"Temperatur?"}}},chip:{"chip-picker":{add:"Chip hinzufügen",chips:"Chips",clear:"Löschen",edit:"Editieren",select:"Chip auswählen",types:{action:"Aktion","alarm-control-panel":"Alarm",back:"Zurück",conditional:"Bedingung",entity:"Entität",light:"Licht",menu:"Menü",quickbar:"Quickbar",spacer:"Abstand",template:"Vorlage",weather:"Wetter"}},conditional:{chip:"Chip"},sub_element_editor:{title:"Chip Editor"}}}}}),tl=/* @__PURE__ */$t({default:()=>ar,editor:()=>ir}),el=kt(()=>{ar={editor:ir={badge:{template:{data:{content:"Περιεχόμενο"}}},card:{"alarm-control-panel":{data:{states:"Διαθέσιμες καταστάσεις"},selector:{states:{options:{armed_away:"Οπλισμός ως Εκτός σπιτιού",armed_custom_bypass:"Προσαρμοσμένη παράκαμψη",armed_home:"Οπλισμός εντός",armed_night:"Οπλισμός νυκτός",armed_vacation:"Οπλισμός διακοπών"}}}},chips:{data:{alignment:"Ευθυγράμμιση"}},climate:{selector:{hvac_modes:{options:{auto:"Αυτόματο",cool:"Ψύξη",dry:"Ξηρός",fan_only:"Μόνο ανεμιστήρας",heat:"Θέρμανση",heat_cool:"Θέρμανση/Ψύξη",off:"Ανενεργό"}}}},cover:{data:{show_buttons_control:"Έλεγχος κουμπιών;",show_position_control:"Έλεγχος θέσης;"}},fan:{data:{show_oscillate_control:"Έλεγχος ταλάντωσης;",show_percentage_control:"Έλεγχος ποσοστού;"}},generic:{data:{content_info:"Περιεχόμενο",icon_animation:"Κίνηση εικονιδίου όταν είναι ενεργό;",icon_color:"Χρώμα εικονιδίου",layout:"Διάταξη",primary_info:"Πρωτεύουσες πληροφορίες",secondary_info:"Δευτερεύουσες πληροφορίες",use_entity_picture:"Χρήση εικόνας οντότητας;"},selector:{alignment:{options:{center:"Στοίχιση στο κέντρο",default:"Προεπιλεγμένη στοίχιση",end:"Στοίχιση δεξιά",justify:"Πλήρης στοίχιση",start:"Στοίχιση αριστερά"}},info:{options:{default:"Προεπιλεγμένες πληροφορίες","last-changed":"Τελευταία αλλαγή","last-updated":"Τελευταία ενημέρωση",name:"Όνομα",none:"Τίποτα",state:"Κατάσταση"}},layout:{options:{default:"Προεπιλεγμένη διάταξη",horizontal:"Οριζόντια διάταξη",vertical:"Κάθετη διάταξη"}}}},"legacy-template":{data:{multiline_secondary:"Δευτερεύουσες πολλαπλών γραμμών;",primary:"Πρωτεύουσες πληροφορίες",secondary:"Δευτερεύουσες πληροφορίες"}},light:{data:{show_brightness_control:"Έλεγχος φωτεινότητας;",show_color_control:"Έλεγχος χρώματος;",show_color_temp_control:"Έλεγχος χρώματος θερμοκρασίας;",use_light_color:"Χρήση χρώματος φωτος"}},"media-player":{data:{media_controls:"Έλεγχος πολυμέσων",use_media_artwork:"Χρήση έργων τέχνης πολυμέσων",use_media_info:"Χρήση πληροφοριών πολυμέσων",volume_controls:"Χειριστήρια έντασης ήχου"},selector:{media_controls:{options:{next:"Επόμενο κομμάτι",on_off:"Ενεργοποίηση/απενεργοποίηση",play_pause_stop:"Αναπαραγωγή/παύση/διακοπή",previous:"Προηγούμενο κομμάτι",repeat:"Λειτουργία επανάληψης",shuffle:"Τυχαία σειρά"}},volume_controls:{options:{volume_buttons:"Κουμπιά έντασης ήχου",volume_mute:"Σίγαση",volume_set:"Επίπεδο έντασης ήχου"}}}},template:{data:{content:"Περιεχόμενο",content_layout:"Διάταξη περιεχομένου",features_position:"Θέση χαρακτηριστικών",icon_double_tap_action:"Συμπεριφορά διπλού πατήματος εικονιδίου",icon_hold_action:"Συμπεριφορά πατήματος και κρατήματος εικονιδίου",icon_tap_action:"Συμπεριφορά πατήματος εικονιδίου",multiline_secondary:"Δευτερεύουσες πολλαπλών γραμμών;",primary:"Πρωτεύουσες πληροφορίες",secondary:"Δευτερεύουσες πληροφορίες"},selector:{content_layout:{options:{horizontal:"Οριζόντια",vertical:"Κάθετα"}},features_position:{options:{bottom:"Τέρμα κάτω",inline:"Σε γραμμή"},options_description:{bottom:"Εμφανίζει όλα τα χαρακτηριστικά σε στοίβα"}}}},title:{data:{subtitle:"Υπότιτλος",title:"Τίτλος"}},update:{data:{show_buttons_control:"Έλεγχος κουμπιών;"}},vacuum:{data:{commands:"Εντολές"},selector:{commands:{options:{clean_spot:"Καθαρό σημείο",locate:"Εντοπισμός",return_home:"Επιστροφή στη βάση",start_pause:"Εναρξη/Παύση",stop:"Στοπ"}}}},weather:{data:{show_conditions:"Συνθήκες;",show_temperature:"Θερμοκρασία;"}}},chip:{"chip-picker":{add:"Προσθήκη chip",chips:"Chips",clear:"Καθαρισμός",edit:"Επεξεργασία",select:"Επιλογή chip",types:{action:"Ενέργεια","alarm-control-panel":"Συναγερμός",back:"Πίσω",conditional:"Υπό προϋποθέσεις",entity:"Οντότητα",light:"Φως",menu:"Μενού",template:"Πρότυπο",weather:"Καιρός"}},conditional:{chip:"Chip"},sub_element_editor:{title:"Επεξεργαστής Chip"}}}}}),ol=/* @__PURE__ */$t({card:()=>rr,default:()=>lr,editor:()=>sr}),nl=kt(()=>{lr={card:rr={not_found:"Entidad no encontrada"},editor:sr={badge:{template:{data:{content:"Contenido",label:"Etiqueta"}}},card:{"alarm-control-panel":{data:{states:"Estados disponibles"},selector:{states:{options:{armed_away:"Armar ausente",armed_custom_bypass:"Bypass personalizada",armed_home:"Armar en casa",armed_night:"Armar noche",armed_vacation:"Armar por vacaciones"}}}},chips:{data:{alignment:"Alineación"}},climate:{data:{hvac_modes:"Modos de climatización",show_temperature_control:"¿Control de temperatura?"},selector:{hvac_modes:{options:{auto:"Auto",cool:"Frío",dry:"Deshumidificar",fan_only:"Solo ventilador",heat:"Calor",heat_cool:"Calor/Frío",off:"Apagado"}}}},cover:{data:{show_buttons_control:"¿Botones de control?",show_position_control:"¿Control de posición?",show_tilt_position_control:"¿Control de inclinación?"}},empty:{no_config_options:"Esta carta no tiene opciones de config."},fan:{data:{show_direction_control:"¿Control de dirección?",show_oscillate_control:"¿Controlar oscilación?",show_percentage_control:"¿Controlar porcentaje?"}},generic:{data:{collapsible_controls:"Contraer controles cuando está apagado",color:"Color",content_info:"Contenido",fill_container:"Rellenar",icon_animation:"¿Icono animado cuando está activo?",icon_color:"Color de icono",icon_type:"Tipo de icono",layout:"Diseño",primary_info:"Información primaria",secondary_info:"Información secundaria",use_entity_picture:"¿Usar imagen de entidad?"},selector:{alignment:{options:{center:"Centrado",default:"Alineación predeterminada",end:"Final",justify:"Justificado",start:"Inicio"}},icon_type:{options:{default:"Por defecto","entity-picture":"Imagen de entidad",icon:"Icono",none:"Ninguno"}},info:{options:{default:"Información predeterminada","last-changed":"Último cambio","last-updated":"Última actualización",name:"Nombre",none:"Ninguno",state:"Estado"}},layout:{options:{default:"Diseño predeterminado",horizontal:"Diseño horizontal",vertical:"Diseño vertical"}}}},humidifier:{data:{show_target_humidity_control:"¿Controlar humedad?"}},"legacy-template":{data:{badge_color:"Color del distintivo",badge_icon:"Icono del distintivo",multiline_secondary:"¿Secundaria multilínea?",primary:"Información primaria",secondary:"Información secundaria"}},light:{data:{show_brightness_control:"¿Controlar brillo?",show_color_control:"¿Controlar color?",show_color_temp_control:"¿Controlar temperatura del color?",use_light_color:"Usar color de la luz"}},lock:{lock:"Bloquear",open:"Abrir",unlock:"Desbloquear"},"media-player":{data:{media_controls:"Controles multimedia",show_volume_level:"Mostrar nivel de volumen",use_media_artwork:"Usar ilustraciones multimedia",use_media_info:"Usar información multimedia",volume_controls:"Controles de volumen"},selector:{media_controls:{options:{next:"Pista siguiente",on_off:"Activar/desactivar",play_pause_stop:"Reproducir/pausa/parar",previous:"Pista anterior",repeat:"Modo de repetición",shuffle:"Aleatoria"}},volume_controls:{options:{volume_buttons:"Botones de volumen",volume_mute:"Silenciar",volume_set:"Nivel de volumen"}}}},number:{data:{display_mode:"Modo de visualización"},selector:{display_mode:{options:{buttons:"Botones",default:"Por defecto (deslizante)",slider:"Control deslizante"}}}},template:{data:{badge_color:"Color del distintivo",badge_icon:"Icono del distintivo",content:"Contenido",content_layout:"Diseño del contenido",features_position:"Posición de las características",icon_double_tap_action:"Comportamiento del icono al tocar dos veces",icon_hold_action:"Comportamiento del icono al mantener pulsado",icon_tap_action:"Comportamiento del toque del icono",multiline_secondary:"¿Secundaria multilínea?",primary:"Información primaria",secondary:"Información secundaria"},selector:{content_layout:{options:{horizontal:"Horizontal",vertical:"Vertical"}},features_position:{options:{bottom:"Abajo",inline:"En línea"},options_description:{bottom:"Muestra todas las características apiladas",inline:"Muestra las funciones en dos columnas, empezando junto al nombre"}}}},title:{data:{subtitle:"Subtítulo",subtitle_tap_action:"Acción al tocar el subtítulo",title:"Título",title_tap_action:"Acción al tocar el título"}},update:{data:{show_buttons_control:"¿Botones de control?"}},vacuum:{data:{commands:"Comandos"},selector:{commands:{options:{clean_spot:"Limpiar punto",locate:"Localizar",on_off:"Activar/desactivar",return_home:"Volver a la base",start_pause:"Iniciar/Pausar",stop:"Detener"}}}},weather:{data:{show_conditions:"¿Condiciones?",show_temperature:"¿Temperatura?"}}},chip:{"chip-picker":{add:"Añadir chip",chips:"Chips",clear:"Limpiar",edit:"Editar",select:"Seleccionar chip",types:{action:"Acción","alarm-control-panel":"Alarma",back:"Volver",conditional:"Condicional",entity:"Entidad",light:"Luz",menu:"Menú",spacer:"Espaciador",template:"Plantilla",weather:"Clima"}},conditional:{chip:"Chip"},sub_element_editor:{title:"Editor de chip"}}}}}),il=/* @__PURE__ */$t({card:()=>cr,default:()=>dr,editor:()=>ur}),al=kt(()=>{dr={card:cr={not_found:"Entiteettiä ei löytynyt"},editor:ur={badge:{template:{data:{content:"Sisältö",label:"Nimiö"}}},card:{"alarm-control-panel":{data:{states:"Käytettävissä olevat tilat"},selector:{states:{options:{armed_away:"Viritä (poissa)",armed_custom_bypass:"Mukautettu ohitus",armed_home:"Viritä (kotona)",armed_night:"Viritä yöksi",armed_vacation:"Aktivoi lomatila"}}}},chips:{data:{alignment:"Asettelu"}},climate:{data:{hvac_modes:"HVAC-tilat",show_temperature_control:"Lämpötilan säätö?"},selector:{hvac_modes:{options:{cool:"Jäähdytys",dry:"Kuivaus",fan_only:"Vain tuuletin",heat:"Lämmitys",heat_cool:"Lämmitys/jäähdytys",off:"Pois"}}}},cover:{data:{show_buttons_control:"Toimintopainikkeet?",show_position_control:"Sijainnin hallinta?",show_tilt_position_control:"Kallistuksen säätö?"}},fan:{data:{show_oscillate_control:"Oskillaation säätö?",show_percentage_control:"Prosentuaalinen säätö?"}},generic:{data:{collapsible_controls:"Supista säätimet ollessa pois-tilassa",color:"Väri",content_info:"Sisältö",fill_container:"Täytä alue",icon_animation:"Animoi kuvake, kun aktiivinen?",icon_color:"Ikonin väri",icon_type:"Kuvakkeen tyyppi",layout:"Asettelu",primary_info:"Ensisijaiset tiedot",secondary_info:"Toissijaiset tiedot",use_entity_picture:"Käytä kohteen kuvaa?"},selector:{alignment:{options:{center:"Keskitä",default:"Keskitys",end:"Loppu",justify:"Sovita",start:"Alku"}},icon_type:{options:{default:"Oletustyyppi","entity-picture":"Kohteen kuva",icon:"Kuvake",none:"Ei mitään"}},info:{options:{default:"Oletustiedot","last-changed":"Viimeksi muuttunut","last-updated":"Viimeksi päivittynyt",name:"Nimi",none:"Ei mitään",state:"Tila"}},layout:{options:{default:"Oletusasettelu",horizontal:"Vaakasuuntainen",vertical:"Pystysuuntainen"}}}},humidifier:{data:{show_target_humidity_control:"Kosteudenhallinta?"}},"legacy-template":{data:{badge_color:"Merkin väri",badge_icon:"Merkin kuvake",multiline_secondary:"Monirivinen toissijainen tieto?",primary:"Ensisijaiset tiedot",secondary:"Toissijaiset tiedot"}},light:{data:{show_brightness_control:"Kirkkauden säätö?",show_color_control:"Värin säätö?",show_color_temp_control:"Värilämpötilan säätö?",use_light_color:"Käytä valaisimen väriä"}},lock:{lock:"Lukitse",open:"Avaa",unlock:"Poista lukitus"},"media-player":{data:{media_controls:"Toiminnot",show_volume_level:"Näytä äänenvoimakkuuden hallinta",use_media_artwork:"Käytä median kuvituksia",use_media_info:"Käytä median tietoja",volume_controls:"Äänenvoimakkuuden hallinta"},selector:{media_controls:{options:{next:"Seuraava kappale",on_off:"Päälle/pois",play_pause_stop:"Toista/keskeytä/pysäytä",previous:"Edellinen kappale",repeat:"Jatkuva toisto",shuffle:"Sekoita"}},volume_controls:{options:{volume_buttons:"Äänenvoimakkuuspainikkeet",volume_mute:"Mykistä",volume_set:"Äänenvoimakkuus"}}}},number:{data:{display_mode:"Näyttötila"},selector:{display_mode:{options:{buttons:"Painikkeet",default:"Oletus (liukusäädin)",slider:"Liukusäädin"}}}},template:{data:{badge_color:"Merkin väri",badge_icon:"Merkin kuvake",content:"Sisältö",content_layout:"Sisällön asettelu",features_position:"Ominaisuuksien sijainti",icon_double_tap_action:"Kuvakkeen kaksoisnapautus käyttäytyminen",icon_hold_action:"Kuvakkeen pito käyttäytyminen",icon_tap_action:"Kuvakkeen napauttamisen käyttäytyminen",multiline_secondary:"Monirivinen toissijainen tieto?",primary:"Ensisijaiset tiedot",secondary:"Toissijaiset tiedot"},selector:{content_layout:{options:{horizontal:"Vaakasuora",vertical:"Pystysuora"}},features_position:{options:{bottom:"Alaosa",inline:"Sisäpuoli"},options_description:{bottom:"Näyttää kaikki ominaisuudet pinottuna",inline:"Näyttää ominaisuudet kahdessa sarakkeessa, alkaa nimen vierestä"}}}},title:{data:{subtitle:"Tekstitys",subtitle_tap_action:"Alaotsikon napautustoiminto",title:"Otsikko",title_tap_action:"Otsikkonapautustoiminto"}},update:{data:{show_buttons_control:"Toimintopainikkeet?"}},vacuum:{data:{commands:"Komennot"},selector:{commands:{options:{clean_spot:"Puhdista paikka",locate:"Paikanna",on_off:"Kytke päälle/pois",return_home:"Palaa kotiin",start_pause:"Käynnistys / Tauko",stop:"Pysäytä"}}}},weather:{data:{show_conditions:"Ehdot?",show_temperature:"Lämpötila?"}}},chip:{"chip-picker":{add:"Lisää merkki",chips:"Merkit",clear:"Tyhjennä",edit:"Muokkaa",select:"Valitse merkki",types:{action:"Toiminto","alarm-control-panel":"Hälytys",back:"Takaisin",conditional:"Ehdollinen",entity:"Kohde",light:"Valaisin",menu:"Valikko",spacer:"Välikappale",template:"Malli",weather:"Sää"}},conditional:{chip:"Merkki"},sub_element_editor:{title:"Merkkieditori"}}}}}),rl=/* @__PURE__ */$t({card:()=>hr,default:()=>fr,editor:()=>pr,migration:()=>mr}),sl=kt(()=>{fr={card:hr={not_found:"Entité inconnue"},editor:pr={badge:{template:{data:{content:"Contenu",label:"Libellé"},data_description:{area:"Utilisée dans les modèles",entity:"Utilisée dans les modèles et les interactions"}}},card:{"alarm-control-panel":{data:{states:"États disponibles"},selector:{states:{options:{armed_away:"Activer (absence)",armed_custom_bypass:"Contournement personnalisé",armed_home:"Activer (présence)",armed_night:"Activer (nuit)",armed_vacation:"Activer (vacances)"}}}},chips:{data:{alignment:"Alignement"}},climate:{data:{hvac_modes:"Modes du thermostat",show_temperature_control:"Contrôle de la température ?"},selector:{hvac_modes:{options:{auto:"Auto",cool:"Climatisation",dry:"Déshumidification",fan_only:"Ventilation uniquement",heat:"Chauffage",heat_cool:"Chauffage/Climatisation",off:"Éteint"}}}},cover:{data:{show_buttons_control:"Contrôle avec boutons ?",show_position_control:"Contrôle de la position ?",show_tilt_position_control:"Contrôle de l'inclinaison ?"}},empty:{no_config_options:"Cette carte n'a pas de paramètres."},fan:{data:{show_direction_control:"Contrôle de la direction ?",show_oscillate_control:"Contrôle de l'oscillation ?",show_percentage_control:"Contrôle de la vitesse ?"}},generic:{data:{area:"Pièce",collapsible_controls:"Reduire les contrôles quand éteint",color:"Couleur",content_info:"Contenu",fill_container:"Remplir le conteneur",icon_animation:"Animation de l'icône ?",icon_color:"Couleur de l'icône",icon_type:"Type d'icône",layout:"Disposition",picture:"Image",primary_info:"Information principale",secondary_info:"Information secondaire",use_entity_picture:"Utiliser l'image de l'entité ?"},data_description:{picture:"Si définie, elle remplacera l'icône."},sections:{badge:{name:"Badge"},content:{name:"Contenu"},context:{name:"Contexte"},features:{name:"Fonctionnalités"},interactions:{name:"Interactions"},layout:{name:"Disposition"}},selector:{alignment:{options:{center:"Centré",default:"Alignement par défaut",end:"Fin",justify:"Justifié",start:"Début"}},icon_type:{options:{default:"Type par défaut","entity-picture":"Image de l'entité",icon:"Icône",none:"Aucune"}},info:{options:{default:"Information par défaut","last-changed":"Dernière modification","last-updated":"Dernière mise à jour",name:"Nom",none:"Aucune",state:"État"}},layout:{options:{default:"Disposition par défault",horizontal:"Disposition horizontale",vertical:"Disposition verticale"}}}},humidifier:{data:{show_target_humidity_control:"Contrôle d'humidité ?"}},"legacy-template":{data:{badge_color:"Couleur du badge",badge_icon:"Icône du badge",multiline_secondary:"Autoriser les informations secondaires sur plusieurs lignes",primary:"Information principale",secondary:"Information secondaire"},data_description:{entity:"Utilisé dans les modèles et les interactions"}},light:{data:{show_brightness_control:"Contrôle de luminosité ?",show_color_control:"Contrôle de la couleur ?",show_color_temp_control:"Contrôle de la température ?",use_light_color:"Utiliser la couleur de la lumière"}},lock:{lock:"Verrouiller",open:"Ouvrir",unlock:"Déverrouiller"},"media-player":{data:{media_controls:"Contrôles du media",show_volume_level:"Afficher le niveau de volume",use_media_artwork:"Utiliser l'illustration du media",use_media_info:"Utiliser les informations du media",volume_controls:"Contrôles du volume"},selector:{media_controls:{options:{next:"Suivant",on_off:"Allumer/Éteindre",play_pause_stop:"Lecture/pause/stop",previous:"Précédent",repeat:"Mode de répétition",shuffle:"Lecture aléatoire"}},volume_controls:{options:{volume_buttons:"Bouton de volume",volume_mute:"Muet",volume_set:"Niveau de volume"}}}},number:{data:{display_mode:"Mode d'affichage"},selector:{display_mode:{options:{buttons:"Boutons",default:"Par défaut (Curseur)",slider:"Curseur"}}}},template:{data:{area:"Pièce",badge_color:"Couleur du badge",badge_icon:"Icône du badge",badge_text:"Texte du badge",content:"Contenu",content_layout:"Disposition du contenu",features_position:"Position des fonctionnalités",icon_double_tap_action:"Action au double appui sur l'icône",icon_hold_action:"Action à l'appui long sur l'icône",icon_tap_action:"Action à l'appui sur l'icône",multiline_secondary:"Autoriser les informations secondaires sur plusieurs lignes",primary:"Information principale",secondary:"Information secondaire"},data_description:{area:"Utilisée dans les modèles et les fonctionnalités",badge_text:"Si définie, elle remplacera l'icône.",entity:"Utilisée dans les modèles, les interactions et les fonctionnalités",multiline_secondary:"La carte peut être plus haute pour s'adapter au texte et ne s'alignera pas toujours avec le système de grille."},selector:{content_layout:{options:{horizontal:"Horizontale",vertical:"Verticale"}},features_position:{options:{bottom:"En bas",inline:"En ligne"},options_description:{bottom:"Affiche toutes les fonctionnalités empilées",inline:"Affiche les fonctionnalités sur deux colonnes, en commençant juste à côté du nom"}}}},title:{data:{alignment:"Alignement",subtitle:"Sous-titre",subtitle_tap_action:"Appui sur le sous-titre",title:"Titre",title_tap_action:"Appui sur le titre"}},update:{data:{show_buttons_control:"Contrôle avec boutons ?"}},vacuum:{data:{commands:"Commandes"},selector:{commands:{options:{clean_spot:"Nettoyer un point spécifique",locate:"Localiser",on_off:"Allumer/Éteindre",return_home:"Retourner à la base",start_pause:"Démarrer/Interrompre",stop:"Arrêter"}}}},weather:{data:{show_conditions:"Conditions ?",show_temperature:"Température ?"}}},chip:{"chip-picker":{add:'Ajouter une "chip"',chips:'"Chips"',clear:"Effacer",edit:"Modifier",select:'Sélectionner une "chip"',types:{action:"Action","alarm-control-panel":"Alarme",back:"Retour",conditional:"Conditionnel",entity:"Entité",light:"Lumière",menu:"Menu",quickbar:"Barre d'accès rapide",spacer:"Espacement",template:"Modèle",weather:"Météo"}},conditional:{chip:"Chip"},sub_element_editor:{title:'Éditeur de "chip"'}}},migration:mr={description:"La configuration de votre carte a été migrée vers la nouvelle version. Vous pouvez trouver plus d’informations sur les changements dans {link}.",ok:"Ok",post:"l'article sur Github",revert:"Revenir en arrière",title:"Carte mise à jour"}}}),ll=/* @__PURE__ */$t({card:()=>_r,default:()=>vr,editor:()=>gr}),cl=kt(()=>{vr={card:_r={not_found:"היישות לא נמצאה"},editor:gr={badge:{template:{data:{content:"תוכן",label:"תווית"}}},card:{"alarm-control-panel":{data:{states:"מצבים זמינים"},selector:{states:{options:{armed_away:"דרוך לא בבית",armed_custom_bypass:"מעקף מותאם אישית",armed_home:"דרוך בבית",armed_night:"דריכה לילית",armed_vacation:"דריכה - חופשה"}}}},chips:{data:{alignment:"יישור"}},climate:{data:{hvac_modes:"מצבי שואב אבק",show_temperature_control:"בקרת טמפרטורה?"},selector:{hvac_modes:{options:{auto:"אוטומטי",cool:"קירור",dry:"יבש",fan_only:"מאוורר בלבד",heat:"חימום",heat_cool:"חימום/קירור",off:"כבוי"}}}},cover:{data:{show_buttons_control:"הצג כפתורי שליטה?",show_position_control:"הצג פקדי מיקום?",show_tilt_position_control:"שליטה בהטייה?"}},empty:{no_config_options:"לכרטיסיה זו אין אפשרויות להגדרה."},fan:{data:{show_direction_control:"שליטה בכיוון?",show_oscillate_control:"שליטה בהתנדנדות?",show_percentage_control:"שליטה באחוז?"}},generic:{data:{collapsible_controls:"הסתר שליטה כשאר מכובה",color:"צבע",content_info:"תוכן",fill_container:"מלא גבולות",icon_animation:"הנפש צלמית אם פעיל?",icon_color:"צבע אייקון",icon_type:"סוג צלמית",layout:"סידור",primary_info:"מידע ראשי",secondary_info:"מידע מישני",use_entity_picture:"השתמש בתמונת הישות?"},selector:{alignment:{options:{center:"אמצע",default:"יישור ברירת מחדל",end:"סוף",justify:"מוצדק",start:"התחלה"}},icon_type:{options:{default:"סוג ברירת מחדל","entity-picture":"תמונת יישות",icon:"צלמית",none:"ריק"}},info:{options:{default:"מידע ברירת מחדל","last-changed":"שונה לאחרונה","last-updated":"עודכן לאחרונה",name:"שם",none:"ריק",state:"מצב"}},layout:{options:{default:"סידור ברירת מחדל",horizontal:"סידור מאוזן",vertical:"סידור מאונך"}}}},humidifier:{data:{show_target_humidity_control:"הצג פקדי לחות?"}},"legacy-template":{data:{badge_color:"צבע תג",badge_icon:"צלמית תג",multiline_secondary:"מידע משני בשורות?",primary:"מידע ראשי",secondary:"מידע מישני"}},light:{data:{show_brightness_control:"שליטה בבהירות?",show_color_control:"הצג פקד צבע?",show_color_temp_control:"הצג פקד גוון תאורה?",use_light_color:"השתמש בצבע האור"}},lock:{lock:"נעל",open:"פתח",unlock:"בטל נעילה"},"media-player":{data:{media_controls:"שליטה במדיה",show_volume_level:"הצג שליטת ווליום",use_media_artwork:"השתמש באומנות מדיה",use_media_info:"השתמש במידע מדיה",volume_controls:"שליטה בווליום"},selector:{media_controls:{options:{next:"רצועה הבאה",on_off:"הדלק/כבה",play_pause_stop:"נגן/השהה/הפסק",previous:"רצועה קודמת",repeat:"חזרה",shuffle:"ערבב"}},volume_controls:{options:{volume_buttons:"כפתורי ווליום",volume_mute:"השתק",volume_set:"רמת ווליום"}}}},number:{data:{display_mode:"הגדרת מצב תצוגה"},selector:{display_mode:{options:{buttons:"לחצנים",default:"ברירת מחדל (סרגל גלילה)",slider:"סרגל גלילה"}}}},template:{data:{badge_color:"צבע תג",badge_icon:"צלמית תג",content:"תוכן",content_layout:"פריסת תוכן",features_position:"מיקום תכונות",icon_double_tap_action:"התנהגות בהקשה כפולה על סמליל",icon_hold_action:"התנהגות בהחזקת סמליל",icon_tap_action:"התנהגות בהקשה על סמליל",multiline_secondary:"מידע משני בשורות?",primary:"מידע ראשי",secondary:"מידע מישני"},selector:{content_layout:{options:{horizontal:"אופקי",vertical:"אנכי"}},features_position:{options:{bottom:"תחתית",inline:"מוטבע"},options_description:{bottom:"מציג את כל התכונות בערימה",inline:"מציג מאפיינים בשתי עמודות, מתחיל ליד השם"}}}},title:{data:{subtitle:"כתובית",subtitle_tap_action:"פעולה בלחיצה על כותרת משנה",title:"כותרת",title_tap_action:"פעולה בלחיצה על הכותרת"}},update:{data:{show_buttons_control:"הצג כפתורי שליטה?"}},vacuum:{data:{commands:"פקודות"},selector:{commands:{options:{clean_spot:"ניקוי נקודתי",locate:"איתור",on_off:"כיבוי/הדלקה",return_home:"חוזר הביתה",start_pause:"התחלה/השהיה",stop:"עצירה"}}}},weather:{data:{show_conditions:"הצג תנאים?",show_temperature:"הצג טמפרטורה?"}}},chip:{"chip-picker":{add:"הוסף שבב",chips:"שבבים",clear:"נקה",edit:"ערוך",select:"בחר שבב",types:{action:"פעולה","alarm-control-panel":"אזעקה",back:"חזור",conditional:"מותנה",entity:"ישות",light:"אור",menu:"תפריט",spacer:"מרווח",template:"תבנית",weather:"מזג אוויר"}},conditional:{chip:"שבב"},sub_element_editor:{title:"עורך שבב"}}}}}),ul=/* @__PURE__ */$t({card:()=>yr,default:()=>wr,editor:()=>br}),dl=kt(()=>{wr={card:yr={not_found:"Entitás nem található"},editor:br={badge:{template:{data:{content:"Tartalom"}}},card:{"alarm-control-panel":{data:{states:"Elérhető állapotok"},selector:{states:{options:{armed_away:"Élesít távol",armed_custom_bypass:"Élesít áthidalással",armed_home:"Élesít (otthon)",armed_night:"Élesít (éjszakai)",armed_vacation:"Élesít (vakáció)"}}}},chips:{data:{alignment:"Rendezés"}},climate:{data:{hvac_modes:"HVAC mód",show_temperature_control:"Hőmérséklet vezérlő"},selector:{hvac_modes:{options:{auto:"Automatikus",cool:"Hűtés",dry:"Párátlanítás",fan_only:"Csak ventilátor",heat:"Fűtés",heat_cool:"Fűtés/Hűtés",off:"Ki"}}}},cover:{data:{show_buttons_control:"Vezérlő gombok",show_position_control:"Pozíció vezérlő",show_tilt_position_control:"Dőlésszög szabályzó"}},fan:{data:{show_oscillate_control:"Oszcilláció vezérlő",show_percentage_control:"Százalékos vezérlő"}},generic:{data:{collapsible_controls:"Vezérlők összezárása kikapcsolt állapotban",content_info:"Tartalom",fill_container:"Tároló kitöltése",icon_animation:"Ikon animálása aktív állapotban",icon_color:"Ikon szín",icon_type:"Ikon típus",layout:"Elrendezés",primary_info:"Elsődleges információ",secondary_info:"Másodlagos információ",use_entity_picture:"Entitás kép használata"},selector:{alignment:{options:{center:"Közepe",default:"Alapértelmezett rendezés",end:"Vége",justify:"Sorkizárt",start:"Kezdete"}},icon_type:{options:{default:"Alapértelmezett típus","entity-picture":"Entitás kép",icon:"Ikon",none:"Egyik sem"}},info:{options:{default:"Alepértelmezett információ","last-changed":"Utoljára módosítva","last-updated":"Utoljára frissítve",name:"Név",none:"Egyik sem",state:"Állapot"}},layout:{options:{default:"Alapértelmezet elrendezés",horizontal:"Vízszintes elrendezés",vertical:"Függőleges elrendezés"}}}},humidifier:{data:{show_target_humidity_control:"Páratartalom vezérlő"}},"legacy-template":{data:{badge_color:"Jelvény szín",badge_icon:"Jelvény ikon",multiline_secondary:"Másodlagost több sorba?",primary:"Elsődleges információ",secondary:"Másodlagos információ"}},light:{data:{show_brightness_control:"Fényerő vezérlő",show_color_control:"Szín vezérlő",show_color_temp_control:"Színhőmérséklet vezérlő",use_light_color:"Fény szín használata"}},lock:{lock:"Zár",open:"Nyitva",unlock:"Nyit"},"media-player":{data:{media_controls:"Média vezérlők",show_volume_level:"Hangerő mutatása",use_media_artwork:"Média borító használata",use_media_info:"Média infó használata",volume_controls:"Hangerő vezérlők"},selector:{media_controls:{options:{next:"Következő szám",on_off:"Ki/bekapcsolás",play_pause_stop:"Lejátszás/szünet/állj",previous:"Előző szám",repeat:"Ismétlés módja",shuffle:"Véletlen lejátszás"}},volume_controls:{options:{volume_buttons:"Hangerő gombok",volume_mute:"Némítás",volume_set:"Hangerő szint"}}}},number:{data:{display_mode:"Megjelenítési mód"},selector:{display_mode:{options:{buttons:"Gombok",default:"Alepértelmezett (csúszka)",slider:"Csúszka"}}}},template:{data:{badge_color:"Jelvény szín",badge_icon:"Jelvény ikon",content:"Tartalom",content_layout:"Tartalom elrendezése",features_position:"Funkciók pozíciója",icon_double_tap_action:"Ikon dupla koppintásának viselkedése",icon_hold_action:"Ikon hosszan nyomásának viselkedése",icon_tap_action:"Ikonérintési viselkedés",multiline_secondary:"Másodlagost több sorba?",primary:"Elsődleges információ",secondary:"Másodlagos információ"},selector:{content_layout:{options:{horizontal:"Vízszintes",vertical:"Függőleges"}},features_position:{options:{bottom:"Alul",inline:"Beágyazott"},options_description:{bottom:"Az összes funkciót egymás alatt jeleníti meg",inline:"A funkciókat két oszlopban jeleníti meg, a név mellett kezdve"}}}},title:{data:{subtitle:"Alcím",subtitle_tap_action:"Alcímre koppintáskor",title:"Fejléc",title_tap_action:"Fejlécre koppintáskor"}},update:{data:{show_buttons_control:"Vezérlő gombok"}},vacuum:{data:{commands:"Utasítások"},selector:{commands:{options:{clean_spot:"Pozíció takarítása",locate:"Keresés",on_off:"Ki/Bekapcsolás",return_home:"Hazatérés",start_pause:"Indítás/szünet",stop:"Leállítás"}}}},weather:{data:{show_conditions:"Állapotok",show_temperature:"Hőmérséklet"}}},chip:{"chip-picker":{add:"Chip hozzáadása",chips:"Chip-ek",clear:"Ürítés",edit:"Szerkesztés",select:"Chip kiválasztása",types:{action:"Művelet","alarm-control-panel":"Riasztó",back:"Vissza",conditional:"Feltételes",entity:"Entitás",light:"Fényforrás",menu:"Menü",spacer:"Térköz",template:"Sablon",weather:"Időjárás"}},conditional:{chip:"Chip"},sub_element_editor:{title:"Chip szerkesztő"}}}}}),hl=/* @__PURE__ */$t({card:()=>kr,default:()=>$r,editor:()=>Cr}),pl=kt(()=>{$r={card:kr={not_found:"Entitas tidak ditemukan"},editor:Cr={badge:{template:{data:{content:"Konten",label:"Label"}}},card:{"alarm-control-panel":{data:{states:"Status yang tersedia"},selector:{states:{options:{armed_away:"Aktifkan utk keluar",armed_custom_bypass:"Diaktifkan khusus",armed_home:"Aktifkan utk di rumah",armed_night:"Aktifkan utk malam",armed_vacation:"Aktifkan utk liburan"}}}},chips:{data:{alignment:"Perataan"}},climate:{data:{hvac_modes:"Mode HVAC",show_temperature_control:"Kontrol suhu?"},selector:{hvac_modes:{options:{auto:"Otomatis",cool:"Dingin",dry:"Kering",fan_only:"Hanya kipas",heat:"Panas",heat_cool:"Panas/Dingin",off:"Mati"}}}},cover:{data:{show_buttons_control:"Tombol kontrol?",show_position_control:"Kontrol posisi?",show_tilt_position_control:"Kontrol kemiringan?"}},fan:{data:{show_oscillate_control:"Kontrol osilasi?",show_percentage_control:"Kontrol persentase?"}},generic:{data:{collapsible_controls:"Sembunyikan kontrol saat mati",color:"Warna",content_info:"Konten",fill_container:"Isi kontainer",icon_animation:"Animasikan ikon saat aktif?",icon_color:"Warna ikon",icon_type:"Tipe ikon",layout:"Tata letak",primary_info:"Informasi primer",secondary_info:"Informasi sekunder",use_entity_picture:"Gunakan gambar entitas?"},selector:{alignment:{options:{center:"Tengah",default:"Perataan bawaan",end:"Akhir",justify:"Rata kanan-kiri",start:"Awal"}},icon_type:{options:{default:"Tipe bawaan","entity-picture":"Gambar entitas",icon:"Ikon",none:"Tidak ada"}},info:{options:{default:"Informasi bawaan","last-changed":"Terakhir Diubah","last-updated":"Terakhir Diperbarui",name:"Nama",none:"Tidak ada",state:"Status"}},layout:{options:{default:"Tata letak bawaan",horizontal:"Tata letak horizontal",vertical:"Tata letak vertikal"}}}},humidifier:{data:{show_target_humidity_control:"Kontrol kelembapan?"}},"legacy-template":{data:{badge_color:"Warna lencana",badge_icon:"Ikon lencana",multiline_secondary:"Info sekunder multibaris?",primary:"Informasi primer",secondary:"Informasi sekunder"}},light:{data:{show_brightness_control:"Kontrol kecerahan?",show_color_control:"Kontrol warna?",show_color_temp_control:"Kontrol suhu warna?",use_light_color:"Gunakan warna lampu"}},lock:{lock:"Kunci",open:"Buka",unlock:"Buka kunci"},"media-player":{data:{media_controls:"Kontrol media",show_volume_level:"Tampilkan level volume",use_media_artwork:"Gunakan gambar seni media",use_media_info:"Gunakan info media",volume_controls:"Kontrol volume"},selector:{media_controls:{options:{next:"Lagu berikutnya",on_off:"Nyalakan/Matikan",play_pause_stop:"Putar/jeda/stop",previous:"Lagu sebelumnya",repeat:"Mode pengulangan",shuffle:"Acak"}},volume_controls:{options:{volume_buttons:"Tombol volume",volume_mute:"Bisukan",volume_set:"Level volume"}}}},number:{data:{display_mode:"Mode Tampilan"},selector:{display_mode:{options:{buttons:"Tombol",default:"Bawaan (geser)",slider:"Geser"}}}},template:{data:{badge_color:"Warna lencana",badge_icon:"Ikon lencana",content:"Konten",content_layout:"Tata letak konten",features_position:"Fitur posisi",icon_double_tap_action:"Perilaku ketuk ganda ikon",icon_hold_action:"Perilaku ketuk-tahan ikon",icon_tap_action:"Perilaku ketuk ikon",multiline_secondary:"Info sekunder multibaris?",primary:"Informasi primer",secondary:"Informasi sekunder"},selector:{content_layout:{options:{horizontal:"Horizontal",vertical:"Vertikal"}},features_position:{options:{bottom:"Bawah",inline:"Sebaris"},options_description:{bottom:"Tampilkan semua fitur ditumpuk",inline:"Menampilkan fitur dalam dua kolom, dimulai dari di samping nama."}}}},title:{data:{subtitle:"Subjudul",subtitle_tap_action:"Tindakan ketuk subjudul",title:"Judul",title_tap_action:"Tindakan ketuk judul"}},update:{data:{show_buttons_control:"Tombol kontrol?"}},vacuum:{data:{commands:"Perintah"},selector:{commands:{options:{clean_spot:"Bersihkan area tertentu",locate:"Temukan",on_off:"Nyalakan/Matikan",return_home:"Kembali ke dok",start_pause:"Mulai/jeda",stop:"Hentikan"}}}},weather:{data:{show_conditions:"Kondisi?",show_temperature:"Suhu?"}}},chip:{"chip-picker":{add:"Tambah cip",chips:"Cip",clear:"Hapus",edit:"Edit",select:"Pilih cip",types:{action:"Tindakan","alarm-control-panel":"Alarm",back:"Kembali",conditional:"Kondisional",entity:"Entitas",light:"Lampu",menu:"Menu",spacer:"Pemisah",template:"Templat",weather:"Cuaca"}},conditional:{chip:"Cip"},sub_element_editor:{title:"Editor cip"}}}}}),ml=/* @__PURE__ */$t({card:()=>Er,default:()=>Ar,editor:()=>xr}),fl=kt(()=>{Ar={card:Er={not_found:"Entità non trovata"},editor:xr={badge:{template:{data:{content:"Contenuto",label:"Etichetta"}}},card:{"alarm-control-panel":{data:{states:"Stati disponibili"},selector:{states:{options:{armed_away:"Attiva fuori casa",armed_custom_bypass:"Esclusione personalizzata",armed_home:"Attiva in casa",armed_night:"Attiva notte",armed_vacation:"Attiva in vacanza"}}}},chips:{data:{alignment:"Allineamento"}},climate:{data:{hvac_modes:"Modalità del termostato",show_temperature_control:"Controllo della temperatura?"},selector:{hvac_modes:{options:{auto:"Automatico",cool:"Freddo",dry:"Deumidificazione",fan_only:"Ventilazione",heat:"Riscaldamento",heat_cool:"Caldo/Freddo",off:"Spento"}}}},cover:{data:{show_buttons_control:"Pulsanti di controllo",show_position_control:"Controllo percentuale apertura",show_tilt_position_control:"Controllo percentuale inclinazione"}},fan:{data:{show_oscillate_control:"Controllo oscillazione",show_percentage_control:"Controllo potenza"}},generic:{data:{collapsible_controls:"Nascondi i controlli quando spento",color:"Colore",content_info:"Contenuto",fill_container:"Riempi il contenitore",icon_animation:"Anima l'icona quando attiva",icon_color:"Colore dell'icona",icon_type:"Tipo icona",layout:"Disposizione",primary_info:"Informazione primaria",secondary_info:"Informazione secondaria",use_entity_picture:"Usa l'immagine dell'entità"},selector:{alignment:{options:{center:"Centro",default:"Allineamento predefinito",end:"Fine",justify:"Giustificato",start:"Inizio"}},icon_type:{options:{default:"Tipo predefinito","entity-picture":"Immagine dell'entità",icon:"Icona",none:"Nessuna"}},info:{options:{default:"Informazione predefinita","last-changed":"Ultimo cambiamento","last-updated":"Ultimo aggiornamento",name:"Nome",none:"Nessuno",state:"Stato"}},layout:{options:{default:"Disposizione predefinita",horizontal:"Disposizione orizzontale",vertical:"Disposizione verticale"}}}},humidifier:{data:{show_target_humidity_control:"Controllo umidità"}},"legacy-template":{data:{badge_color:"Colore del badge",badge_icon:"Icona del badge",multiline_secondary:"Abilita frasi multilinea",primary:"Informazione primaria",secondary:"Informazione secondaria"}},light:{data:{show_brightness_control:"Controllo luminosità",show_color_control:"Controllo colore",show_color_temp_control:"Controllo temperatura",use_light_color:"Usa il colore della luce"}},lock:{lock:"Blocca",open:"Aperto",unlock:"Sblocca"},"media-player":{data:{media_controls:"Controlli media",show_volume_level:"Mostra volume",use_media_artwork:"Usa la copertina della sorgente",use_media_info:"Mostra le informazioni della sorgente",volume_controls:"Controlli del Volume"},selector:{media_controls:{options:{next:"Traccia successiva",on_off:"Accendi/Spegni",play_pause_stop:"Play/Pausa/Stop",previous:"Traccia precedente",repeat:"Ciclo continuo",shuffle:"Riproduzione casuale"}},volume_controls:{options:{volume_buttons:"Bottoni del volume",volume_mute:"Silenzia",volume_set:"Livello del volume"}}}},number:{data:{display_mode:"Modalità di visualizzazione"},selector:{display_mode:{options:{buttons:"Pulsanti",default:"Predefinito (cursore)",slider:"Cursore"}}}},template:{data:{badge_color:"Colore del badge",badge_icon:"Icona del badge",content:"Contenuto",content_layout:"Disposizione del contenuto",features_position:"Posizione delle funzionalità",icon_double_tap_action:"Al doppio tocco sull'icona",icon_hold_action:"Alla pressione prolungata dell'icona",icon_tap_action:"Al tocco dell'icona",multiline_secondary:"Abilita frasi multilinea",primary:"Informazione primaria",secondary:"Informazione secondaria"},selector:{content_layout:{options:{horizontal:"Orizzontale",vertical:"Verticale"}},features_position:{options:{bottom:"In basso",inline:"In linea"},options_description:{bottom:"Mostra tutte le funzionalità sovrapposte",inline:"Mostra le caratteristiche in due colonne, a partire da accanto al nome"}}}},title:{data:{subtitle:"Sottotitolo",subtitle_tap_action:"Azione di tap sul sottotitolo",title:"Titolo",title_tap_action:"Azione di tap sul titolo"}},update:{data:{show_buttons_control:"Pulsanti di controllo"}},vacuum:{data:{commands:"Comandi"},selector:{commands:{options:{clean_spot:"Pulizia localizzata",locate:"Individua",on_off:"Accendi/Spegni",return_home:"Ritorna alla base",start_pause:"Avvio/Pausa",stop:"Arresta"}}}},weather:{data:{show_conditions:"Condizioni",show_temperature:"Temperatura"}}},chip:{"chip-picker":{add:"Aggiungi chip",chips:"Chips",clear:"Rimuovi",edit:"Modifica",select:"Seleziona chip",types:{action:"Azione","alarm-control-panel":"Allarme",back:"Pulsante indietro",conditional:"Condizione",entity:"Entità",light:"Luce",menu:"Menù",spacer:"Distanziere",template:"Modello",weather:"Meteo"}},conditional:{chip:"Chip"},sub_element_editor:{title:"Editor di chip"}}}}}),_l=/* @__PURE__ */$t({default:()=>Tr,editor:()=>Sr}),gl=kt(()=>{Tr={editor:Sr={badge:{template:{data:{content:"내용"}}},card:{"alarm-control-panel":{data:{states:"사용 가능한 상태"},selector:{states:{options:{armed_away:"외출 모드",armed_custom_bypass:"사용자 지정 우회",armed_home:"재실 모드",armed_night:"야간 모드",armed_vacation:"휴가 모드"}}}},chips:{data:{alignment:"정렬"}},climate:{data:{hvac_modes:"HVAC 모드",show_temperature_control:"온도 조절 표시"},selector:{hvac_modes:{options:{auto:"자동",cool:"냉방",dry:"제습",fan_only:"송풍",heat:"난방",heat_cool:"냉난방",off:"꺼짐"}}}},cover:{data:{show_buttons_control:"컨트롤 버튼 표시",show_position_control:"위치 컨트롤 표시",show_tilt_position_control:"기울기 컨트롤 표시"}},fan:{data:{show_oscillate_control:"오실레이트 컨트롤",show_percentage_control:"퍼센트 컨트롤"}},generic:{data:{collapsible_controls:"꺼져있을 때 컨트롤 접기",content_info:"내용 정보",fill_container:"콘테이너 채우기",icon_animation:"활성화 시 아이콘 애니메이션 사용",icon_color:"아이콘 색",icon_type:"아이콘 타입",layout:"레이아웃",primary_info:"기본 정보",secondary_info:"보조 정보",use_entity_picture:"엔티티 사진 사용"},selector:{alignment:{options:{center:"중앙",default:"기본 정렬",end:"끝",justify:"행 정렬",start:"시작"}},icon_type:{options:{default:"기본 타입","entity-picture":"엔티티 사진",icon:"아이콘",none:"없음"}},info:{options:{default:"기본 정보","last-changed":"마지막 변경","last-updated":"마지막 업데이트",name:"이름",none:"없음",state:"상태"}},layout:{options:{default:"기본 레이아웃",horizontal:"수평 레이아웃",vertical:"수직 레이아웃"}}}},humidifier:{data:{show_target_humidity_control:"습도 조절 표시"}},"legacy-template":{data:{badge_color:"뱃지 색",badge_icon:"뱃지 아이콘",multiline_secondary:"Multiline secondary?",primary:"기본 정보",secondary:"보조 정보"}},light:{data:{show_brightness_control:"밝기 컨트롤 표시",show_color_control:"색 컨트롤 표시",show_color_temp_control:"색 온도 컨트롤 표시",use_light_color:"조명 색 사용"}},lock:{lock:"잠금",open:"열기",unlock:"잠금 해제"},"media-player":{data:{media_controls:"미디어 컨트롤",show_volume_level:"볼륨 레벨 표시",use_media_artwork:"미디어 아트워크 사용",use_media_info:"미디어 정보 사용",volume_controls:"볼륨 컨트롤"},selector:{media_controls:{options:{next:"다음 트랙",on_off:"켜기/끄기",play_pause_stop:"재생/일시 정지/정지",previous:"이전 트랙",repeat:"반복 모드",shuffle:"섞기"}},volume_controls:{options:{volume_buttons:"볼륨 버튼",volume_mute:"음소거",volume_set:"볼륨 레벨"}}}},template:{data:{badge_color:"뱃지 색",badge_icon:"뱃지 아이콘",content:"내용",content_layout:"콘텐츠 레이아웃",features_position:"기능 위치",icon_double_tap_action:"아이콘 두 번 탭 동작",icon_hold_action:"아이콘 길게 누르기 동작",icon_tap_action:"아이콘 탭 동작",multiline_secondary:"Multiline secondary?",primary:"기본 정보",secondary:"보조 정보"},selector:{content_layout:{options:{horizontal:"수평",vertical:"수직"}},features_position:{options:{bottom:"하단",inline:"인라인"},options_description:{bottom:"모든 기능을 세로로 배치합니다",inline:"이름 옆부터 기능을 두 열로 표시합니다"}}}},title:{data:{subtitle:"부제목",subtitle_tap_action:"부제목 탭 액션",title:"제목",title_tap_action:"제목 탭 액션"}},update:{data:{show_buttons_control:"컨트롤 버튼 표시"}},vacuum:{data:{commands:"명령어"},selector:{commands:{options:{clean_spot:"부분 청소",locate:"위치 찾기",on_off:"켜기/끄기",return_home:"충전대로 복귀",start_pause:"시작/일시 정지",stop:"중지"}}}},weather:{data:{show_conditions:"조건 표시",show_temperature:"온도 표시"}}},chip:{"chip-picker":{add:"칩 추가",chips:"칩",clear:"클리어",edit:"수정",select:"칩 선택",types:{action:"액션","alarm-control-panel":"알람",back:"이전",conditional:"Conditional",entity:"엔티티",light:"조명",menu:"메뉴",template:"템플릿",weather:"날씨"}},conditional:{chip:"칩"},sub_element_editor:{title:"칩 에디터"}}}}}),vl=/* @__PURE__ */$t({card:()=>zr,default:()=>Ir,editor:()=>Mr}),yl=kt(()=>{Ir={card:zr={not_found:"Enhet ikke funnet"},editor:Mr={badge:{template:{data:{content:"Innhold",label:"Etikett"}}},card:{"alarm-control-panel":{data:{states:"Tilgjengelige tilstander"},selector:{states:{options:{armed_away:"Aktiver borte",armed_custom_bypass:"Tilpasset bypass",armed_home:"Aktiver hjemme",armed_night:"Aktiver natt",armed_vacation:"Aktiver ferie"}}}},chips:{data:{alignment:"Justering"}},climate:{data:{hvac_modes:"HVAC-moduser",show_temperature_control:"Temperaturkontroll?"},selector:{hvac_modes:{options:{cool:"Kjøle",dry:"Tørr",fan_only:"Kun vifte",heat:"Varme",heat_cool:"Varme/kjøling",off:"Av"}}}},cover:{data:{show_buttons_control:"Kontrollere med knapper?",show_position_control:"Posisjonskontroll?",show_tilt_position_control:"Vippe kontroll?"}},fan:{data:{show_oscillate_control:"Oscillerende kontroll?",show_percentage_control:"Prosentvis kontroll?"}},generic:{data:{collapsible_controls:"Skjul kontroller når av",color:"Farge",content_info:"Innhold",fill_container:"Fyll beholder",icon_animation:"Animer ikon når aktivt?",icon_color:"Ikon farge",icon_type:"Ikontype",layout:"Oppsett",primary_info:"Primærinformasjon",secondary_info:"Sekundærinformasjon",use_entity_picture:"Bruk enhetsbilde?"},selector:{alignment:{options:{center:"Senter",default:"Standard justering",end:"Slutt",justify:"Blokkjuster",start:"Start"}},icon_type:{options:{default:"Standard type","entity-picture":"Enhetsbilde",icon:"Ikon",none:"Ingen"}},info:{options:{default:"Standard informasjon","last-changed":"Sist endret","last-updated":"Sist oppdatert",name:"Navn",none:"Ingen",state:"Tilstand"}},layout:{options:{default:"Standardoppsett",horizontal:"Horisontalt oppsett",vertical:"Vertikalt oppsett"}}}},humidifier:{data:{show_target_humidity_control:"Fuktighetskontroll?"}},"legacy-template":{data:{badge_color:"Badge farge",badge_icon:"Badge ikon",multiline_secondary:"Multilinje sekundær?",primary:"Primærinformasjon",secondary:"Sekundærinformasjon"}},light:{data:{show_brightness_control:"Lysstyrkekontroll?",show_color_control:"Fargekontroll?",show_color_temp_control:"Temperatur fargekontroll?",use_light_color:"Bruk lys farge"}},lock:{lock:"Lås",open:"Åpne",unlock:"Lås opp"},"media-player":{data:{media_controls:"Media kontroller",show_volume_level:"Vis volumnivå",use_media_artwork:"Bruk mediabilde",use_media_info:"Bruk mediainformasjon",volume_controls:"Volumkontroller"},selector:{media_controls:{options:{next:"Neste spor",on_off:"Slå på/av",play_pause_stop:"Spill/pause/stopp",previous:"Forrige spor",repeat:"Gjenta",shuffle:"Bland"}},volume_controls:{options:{volume_buttons:"Volumknapper",volume_mute:"Demp",volume_set:"Volumnivå"}}}},number:{data:{display_mode:"Visningsmodus"},selector:{display_mode:{options:{buttons:"Knapper",default:"Standard (skyveknapp)",slider:"Skyveknapp"}}}},template:{data:{badge_color:"Badge farge",badge_icon:"Badge ikon",content:"Innhold",content_layout:"Innholdslayout",features_position:"Funksjoner posisjon",icon_double_tap_action:"Dobbelttrykkatferd for ikon",icon_hold_action:"Holdeatferd for ikon",icon_tap_action:"Atferd ved trykk på ikonet",multiline_secondary:"Multilinje sekundær?",primary:"Primærinformasjon",secondary:"Sekundærinformasjon"},selector:{content_layout:{options:{horizontal:"Horisontal",vertical:"Vertikal"}},features_position:{options:{bottom:"Bunn",inline:"Innebygd"},options_description:{bottom:"Viser alle funksjoner stablet",inline:"Viser funksjonene i to kolonner, med start ved siden av navnet"}}}},title:{data:{subtitle:"Undertekst",subtitle_tap_action:"Undertekst tap action",title:"Tittel",title_tap_action:"Tittel tap action"}},update:{data:{show_buttons_control:"Kontroller knapper?"}},vacuum:{data:{commands:"Kommandoer"},selector:{commands:{options:{clean_spot:"Rengjør flekk",locate:"Lokaliser",on_off:"Slå på/av",return_home:"Returner hjem",start_pause:"Start / Pause",stop:"Stopp"}}}},weather:{data:{show_conditions:"Forhold?",show_temperature:"Temperatur?"}}},chip:{"chip-picker":{add:"Legg til chip",chips:"Chips",clear:"Klare",edit:"Endre",select:"Velg chip",types:{action:"Handling","alarm-control-panel":"Alarm",back:"Tilbake",conditional:"Betinget",entity:"Entitet",light:"Lys",menu:"Meny",spacer:"Mellomrom",template:"Mal",weather:"Vær"}},conditional:{chip:"Chip"},sub_element_editor:{title:"Chip redaktør"}}}}}),bl=/* @__PURE__ */$t({card:()=>Pr,default:()=>Nr,editor:()=>jr}),wl=kt(()=>{Nr={card:Pr={not_found:"Entiteit niet gevonden"},editor:jr={badge:{template:{data:{content:"Inhoud",label:"Label"}}},card:{"alarm-control-panel":{data:{states:"Beschikbare statussen"},selector:{states:{options:{armed_away:"Schakel in op afwezig",armed_custom_bypass:"Aangepaste overbrugging",armed_home:"Schakel in op thuis",armed_night:"Schakel in op nacht",armed_vacation:"Schakel in op vakantie"}}}},chips:{data:{alignment:"Uitlijning"}},climate:{data:{hvac_modes:"HVAC-Modi",show_temperature_control:"Temperatuur bediening?"},selector:{hvac_modes:{options:{auto:"Automatisch",cool:"Koelen",dry:"Drogen",fan_only:"Alleen ventilator",heat:"Verwarmen",heat_cool:"Verwarmen/koelen",off:"Uit"}}}},cover:{data:{show_buttons_control:"Bedieningsknoppen?",show_position_control:"Positie bediening?",show_tilt_position_control:"Kantel bediening?"}},empty:{no_config_options:"Deze kaart heeft geen configuratie opties."},fan:{data:{show_direction_control:"Richting bediening?",show_oscillate_control:"Oscillatie bediening?",show_percentage_control:"Bediening middels percentage?"}},generic:{data:{collapsible_controls:"Bedieningselementen verbergen wanneer uitgeschakeld",color:"Kleur",content_info:"Inhoud",fill_container:"Vul container",icon_animation:"Icoon animeren indien actief?",icon_color:"Icoon kleur",icon_type:"Icoon type",layout:"Lay-out",primary_info:"Primaire informatie",secondary_info:"Secundaire informatie",use_entity_picture:"Gebruik afbeelding van entiteit?"},selector:{alignment:{options:{center:"Midden",default:"Standaard uitlijning",end:"Einde",justify:"Uitlijnen",start:"Begin"}},icon_type:{options:{default:"Standaard icoon type","entity-picture":"Entiteit afbeelding",icon:"Icoon",none:"Geen"}},info:{options:{default:"Standaard informatie","last-changed":"Laatst gewijzigd","last-updated":"Laatst bijgewerkt",name:"Naam",none:"Geen",state:"Staat"}},layout:{options:{default:"Standaard lay-out",horizontal:"Horizontale lay-out",vertical:"Verticale lay-out"}}}},humidifier:{data:{show_target_humidity_control:"Vochtigheid bediening?"}},"legacy-template":{data:{badge_color:"Badge kleur",badge_icon:"Badge icoon",multiline_secondary:"Secundaire informatie op meerdere regels tonen?",primary:"Primaire informatie",secondary:"Secundaire informatie"}},light:{data:{show_brightness_control:"Helderheidsbediening?",show_color_control:"Kleur bediening?",show_color_temp_control:"Kleurtemperatuur bediening?",use_light_color:"Gebruik licht kleur"}},lock:{lock:"Vergrendel",open:"Open",unlock:"Ontgrendel"},"media-player":{data:{media_controls:"Mediabediening",show_volume_level:"Toon volumeniveau",use_media_artwork:"Gebruik media omslag",use_media_info:"Gebruik media informatie",volume_controls:"Volumebediening"},selector:{media_controls:{options:{next:"Volgende nummer",on_off:"Zet aan/uit",play_pause_stop:"Speel/pauze/stop",previous:"Vorige nummer",repeat:"Herhalen",shuffle:"Willekeurig afspelen"}},volume_controls:{options:{volume_buttons:"Volume knoppen",volume_mute:"Dempen",volume_set:"Volumeniveau"}}}},number:{data:{display_mode:"Weergave Modus"},selector:{display_mode:{options:{buttons:"Knoppen",default:"Standaard (schuifbalk)",slider:"Schuifbalk"}}}},template:{data:{badge_color:"Badge kleur",badge_icon:"Badge icoon",content:"Inhoud",content_layout:"Inhoudsindeling",features_position:"Positie van functies",icon_double_tap_action:"Dubbeltikgedrag icoon",icon_hold_action:"Vasthoudgedrag icoon",icon_tap_action:"Tikgedrag icoon",multiline_secondary:"Secundaire informatie op meerdere regels tonen?",primary:"Primaire informatie",secondary:"Secundaire informatie"},selector:{content_layout:{options:{horizontal:"Horizontaal",vertical:"Verticaal"}},features_position:{options:{bottom:"Onderkant",inline:"Inline"},options_description:{bottom:"Toon alle functies gestapeld",inline:"Toont functies in twee kolommen, beginnend naast de naam."}}}},title:{data:{subtitle:"Ondertitel",subtitle_tap_action:"Ondertitel tik actie",title:"Titel",title_tap_action:"Titel tik actie"}},update:{data:{show_buttons_control:"Bedieningsknoppen?"}},vacuum:{data:{commands:"Commando's"},selector:{commands:{options:{clean_spot:"Maak plek schoon",locate:"Zoek",on_off:"Zet aan/uit",return_home:"Terugkeren",start_pause:"Start/Pauze",stop:"Stop"}}}},weather:{data:{show_conditions:"Weersomstandigheden?",show_temperature:"Temperatuur?"}}},chip:{"chip-picker":{add:"Toevoegen chip",chips:"Chips",clear:"Maak leeg",edit:"Bewerk",select:"Selecteer chip",types:{action:"Actie","alarm-control-panel":"Alarm",back:"Terug",conditional:"Voorwaardelijk",entity:"Entiteit",light:"Licht",menu:"Menu",spacer:"Afstandhouder",template:"Sjabloon",weather:"Weer"}},conditional:{chip:"Chip"},sub_element_editor:{title:"Chip-editor"}}}}}),kl=/* @__PURE__ */$t({card:()=>Or,default:()=>Dr,editor:()=>Br}),Cl=kt(()=>{Dr={card:Or={not_found:"Nie znaleziono encji"},editor:Br={badge:{template:{data:{content:"Zawartość",label:"Etykieta"}}},card:{"alarm-control-panel":{data:{states:"Dostępne stany"},selector:{states:{options:{armed_away:"Uzbrój (poza domem)",armed_custom_bypass:"Niestandardowy bypass",armed_home:"Uzbrój (w domu)",armed_night:"Uzbrój (noc)",armed_vacation:"Uzbrój (tryb wakacyjny)"}}}},chips:{data:{alignment:"Wyrównanie"}},climate:{data:{hvac_modes:"Tryby urządzenia",show_temperature_control:"Sterowanie temperaturą?"},selector:{hvac_modes:{options:{auto:"auto",cool:"chłodzenie",dry:"osuszanie",fan_only:"tylko wentylator",heat:"grzanie",heat_cool:"grzanie/chłodzenie",off:"wyłączono"}}}},cover:{data:{show_buttons_control:"Przyciski sterujące?",show_position_control:"Sterowanie położeniem?",show_tilt_position_control:"Sterowanie poziomem otwarcia?"}},fan:{data:{show_direction_control:"Kontrola kierunku?",show_oscillate_control:"Sterowanie oscylacją?",show_percentage_control:"Sterowanie procentowe?"}},generic:{data:{collapsible_controls:"Zwiń sterowanie, jeśli wyłączone",color:"Kolor",content_info:"Zawartość",fill_container:"Wypełnij zawartością",icon_animation:"Animować, gdy aktywny?",icon_color:"Kolor ikony",icon_type:"Typ ikony",layout:"Układ",primary_info:"Informacje główne",secondary_info:"Informacje drugorzędne",use_entity_picture:"Użyć obrazu encji?"},selector:{alignment:{options:{center:"Wyśrodkowanie",default:"Wyrównanie domyślne",end:"Wyrównanie do prawej",justify:"Justowanie",start:"Wyrównanie do lewej"}},icon_type:{options:{default:"Domyślny typ","entity-picture":"Obraz encji",icon:"Ikona",none:"Brak"}},info:{options:{default:"Domyślne informacje","last-changed":"Ostatnia zmiana","last-updated":"Ostatnia aktualizacja",name:"Nazwa",none:"Brak",state:"Stan"}},layout:{options:{default:"Układ domyślny",horizontal:"Układ poziomy",vertical:"Układ pionowy"}}}},humidifier:{data:{show_target_humidity_control:"Sterowanie wilgotnością?"}},"legacy-template":{data:{badge_color:"Kolor odznaki",badge_icon:"Ikona odznaki",multiline_secondary:"Drugorzędne wielowierszowe?",primary:"Informacje główne",secondary:"Informacje drugorzędne"}},light:{data:{show_brightness_control:"Sterowanie jasnością?",show_color_control:"Sterowanie kolorami?",show_color_temp_control:"Sterowanie temperaturą światła?",use_light_color:"Użyj koloru światła"}},lock:{lock:"Zablokuj",open:"Otwórz",unlock:"Odblokuj"},"media-player":{data:{media_controls:"Sterowanie multimediami",show_volume_level:"Wyświetl poziom głośności",use_media_artwork:"Użyj okładek multimediów",use_media_info:"Użyj informacji o multimediach",volume_controls:"Sterowanie głośnością"},selector:{media_controls:{options:{next:"Następne nagranie",on_off:"Włącz/wyłącz",play_pause_stop:"Odtwórz/Pauza/Zatrzymaj",previous:"Poprzednie nagranie",repeat:"Powtarzanie",shuffle:"Losowo"}},volume_controls:{options:{volume_buttons:"Przyciski głośności",volume_mute:"Wycisz",volume_set:"Poziom głośności"}}}},number:{data:{display_mode:"Sposób wyświetlania"},selector:{display_mode:{options:{buttons:"Przyciski",default:"Domyślnie (suwak)",slider:"Suwak"}}}},template:{data:{badge_color:"Kolor odznaki",badge_icon:"Ikona odznaki",content:"Zawartość",content_layout:"Układ treści",features_position:"Pozycja funkcji",icon_double_tap_action:"Zachowanie po dwukrotnym kliknięciu ikony",icon_hold_action:"Zachowanie po przytrzymaniu ikony",icon_tap_action:"Zachowanie po kliknięciu ikony",multiline_secondary:"Drugorzędne wielowierszowe?",primary:"Informacje główne",secondary:"Informacje drugorzędne"},selector:{content_layout:{options:{horizontal:"Poziomo",vertical:"Pionowo"}},features_position:{options:{bottom:"Na dole",inline:"W linii"},options_description:{bottom:"Wyświetla wszystkie funkcje w stosie",inline:"Wyświetla funkcje w dwóch kolumnach, zaczynając obok nazwy"}}}},title:{data:{subtitle:"Podtytuł",subtitle_tap_action:"Akcja na podtytule",title:"Tytuł",title_tap_action:"Akcja na tytule"}},update:{data:{show_buttons_control:"Przyciski sterujące?"}},vacuum:{data:{commands:"Polecenia"},selector:{commands:{options:{clean_spot:"Wyczyść miejsce",locate:"Zlokalizuj",on_off:"Włącz/Wyłącz",return_home:"Powrót do bazy",start_pause:"Start/Wstrzymaj",stop:"Zatrzymaj"}}}},weather:{data:{show_conditions:"Warunki?",show_temperature:"Temperatura?"}}},chip:{"chip-picker":{add:"Dodaj czip",chips:"Czipy",clear:"Wyczyść",edit:"Edytuj",select:"Wybierz czip",types:{action:"Akcja","alarm-control-panel":"Alarm",back:"Wstecz",conditional:"Warunkowy",entity:"Encja",light:"Światło",menu:"Menu",spacer:"Odstęp",template:"Szablon",weather:"Pogoda"}},conditional:{chip:"Czip"},sub_element_editor:{title:"Edytor czipów"}}}}}),$l=/* @__PURE__ */$t({card:()=>Hr,default:()=>Ur,editor:()=>Lr,migration:()=>Rr}),El=kt(()=>{Ur={card:Hr={not_found:"Entidade não encontrada"},editor:Lr={badge:{template:{data:{content:"Conteúdo",label:"Rótulo"},data_description:{area:"Usada em modelos",entity:"Usada em modelos e interações"}}},card:{"alarm-control-panel":{data:{states:"Estados disponíveis"},selector:{states:{options:{armed_away:"Armar ausente",armed_custom_bypass:"Bypass personalizado",armed_home:"Armar em casa",armed_night:"Armar noite",armed_vacation:"Armar férias"}}}},chips:{data:{alignment:"Alinhamento"}},climate:{data:{hvac_modes:"Modos do HVAC",show_temperature_control:"Controle de temperatura?"},selector:{hvac_modes:{options:{cool:"Resfriar",dry:"Secar",fan_only:"Apenas ventilar",heat:"Aquecer",heat_cool:"Aquecer/Resfriar",off:"Desligado"}}}},cover:{data:{show_buttons_control:"Botões de controle?",show_position_control:"Controle de posição?",show_tilt_position_control:"Controle de inclinação?"}},empty:{no_config_options:"Esse card não possui opções de configuração."},fan:{data:{show_direction_control:"Controle de direção?",show_oscillate_control:"Controle de oscilação?",show_percentage_control:"Controle de porcentagem?"}},generic:{data:{area:"Área",collapsible_controls:"Recolher controles quando desligado",color:"Cor",content_info:"Conteúdo",fill_container:"Preencher espaço",icon_animation:"Animar ícone quando ativo?",icon_color:"Cor do ícone",icon_type:"Tipo do ícone",layout:"Layout",picture:"Imagem",primary_info:"Informação primária",secondary_info:"Informação secundária",use_entity_picture:"Usar imagem da entidade?"},data_description:{picture:"Se definida, irá substituir o ícone."},sections:{badge:{name:"Badge"},content:{name:"Conteúdo"},context:{name:"Contexto"},features:{name:"Recursos"},interactions:{name:"Interações"},layout:{name:"Layout"}},selector:{alignment:{options:{center:"Centro",default:"Alinhamento padrão",end:"Fim",justify:"Justificado",start:"Início"}},icon_type:{options:{default:"Tipo padrão","entity-picture":"Imagem da entidade",icon:"Ícone",none:"Nenhum"}},info:{options:{default:"Informação padrão","last-changed":"Última alteração","last-updated":"Última atualização",name:"Nome",none:"Nenhum",state:"Estado"}},layout:{options:{default:"Layout padrão",horizontal:"Layout horizontal",vertical:"Layout vertical"}}}},humidifier:{data:{show_target_humidity_control:"Controle de umidade?"}},"legacy-template":{data:{badge_color:"Cor do badge",badge_icon:"Ícone do badge",multiline_secondary:"Permitir informação secundária em várias linhas",primary:"Informação primária",secondary:"Informação secundária"},data_description:{entity:"Usada em modelos e interações"}},light:{data:{show_brightness_control:"Controle de brilho?",show_color_control:"Controle de cor?",show_color_temp_control:"Controle de temperatura de cor?",use_light_color:"Usar cor da luz"}},lock:{lock:"Bloquear",open:"Abrir",unlock:"Desbloquear"},"media-player":{data:{media_controls:"Controles de mídia",show_volume_level:"Mostrar nível de volume",use_media_artwork:"Usar arte da mídia",use_media_info:"Usar informação da mídia",volume_controls:"Controles de volume"},selector:{media_controls:{options:{next:"Próxima faixa",on_off:"Ligar/Desligar",play_pause_stop:"Reproduzir/pausar/parar",previous:"Faixa anterior",repeat:"Modo repetição",shuffle:"Embaralhar"}},volume_controls:{options:{volume_buttons:"Botões de volume",volume_mute:"Mudo",volume_set:"Nível de volume"}}}},number:{data:{display_mode:"Modo de exibição"},selector:{display_mode:{options:{buttons:"Botões",default:"Padrão (deslizante)",slider:"Deslizante"}}}},template:{data:{area:"Área",badge_color:"Cor do badge",badge_icon:"Ícone do badge",badge_text:"Texto do badge",content:"Conteúdo",content_layout:"Layout do conteúdo",features_position:"Posição dos recursos",icon_double_tap_action:"Comportamento ao tocar duas vezes no ícone",icon_hold_action:"Comportamento ao manter o ícone pressionado",icon_tap_action:"Comportamento ao tocar no ícone",multiline_secondary:"Permitir informação secundária em várias linhas",primary:"Informação primária",secondary:"Informação secundária"},data_description:{area:"Usada em modelos e recursos",badge_text:"Se definido, irá substituir o ícone.",entity:"Usada em modelos, interações e recursos",multiline_secondary:"O card pode ficar mais alto para acomodar o texto e nem sempre irá se alinhar ao sistema de grade."},selector:{content_layout:{options:{horizontal:"Horizontal",vertical:"Vertical"}},features_position:{options:{bottom:"Inferior",inline:"Em linha"},options_description:{bottom:"Exibe todos os recursos empilhados",inline:"Exibe os recursos em duas colunas, começando ao lado do nome"}}}},title:{data:{alignment:"Alinhamento",subtitle:"Legenda",subtitle_tap_action:"Ação de toque na legenda",title:"Título",title_tap_action:"Ação de toque no título"}},update:{data:{show_buttons_control:"Botões de controle?"}},vacuum:{data:{commands:"Comandos"},selector:{commands:{options:{clean_spot:"Limpar local",locate:"Localizar",on_off:"Ligar/Desligar",return_home:"Voltar para a base",start_pause:"Iniciar/pausar",stop:"Parar"}}}},weather:{data:{show_conditions:"Condições?",show_temperature:"Temperatura?"}}},chip:{"chip-picker":{add:"Adicionar chip",chips:"Chips",clear:"Limpar",edit:"Editar",select:"Selecionar chip",types:{action:"Ação","alarm-control-panel":"Alarme",back:"Voltar",conditional:"Condicional",entity:"Entidade",light:"Luz",menu:"Menu",quickbar:"Barra rápida",spacer:"Espaçador",template:"Template",weather:"Clima"}},conditional:{chip:"Chip"},sub_element_editor:{title:"Editor de chip"}}},migration:Rr={description:"A configuração do seu card foi migrada para a nova versão. Você encontra mais informações sobre as mudanças {link}.",ok:"Ok",post:"no post do GitHub",revert:"Reverter",title:"Card atualizado"}}}),xl=/* @__PURE__ */$t({card:()=>Vr,default:()=>Kr,editor:()=>Fr}),Al=kt(()=>{Kr={card:Vr={not_found:"Entidade não encontrada"},editor:Fr={badge:{template:{data:{content:"Conteúdo",label:"Rótulo"}}},card:{"alarm-control-panel":{data:{states:"Estados disponíveis"},selector:{states:{options:{armed_away:"Armar ausente",armed_custom_bypass:"Bypass personalizado",armed_home:"Armar em casa",armed_night:"Armado noite",armed_vacation:"Armado férias"}}}},chips:{data:{alignment:"Alinhamento"}},climate:{data:{hvac_modes:"Modos HVAC",show_temperature_control:"Controlo de temperatura?"},selector:{hvac_modes:{options:{auto:"Auto",cool:"Arrefecer",dry:"Secar",fan_only:"Ventilação",heat:"Aquecer",heat_cool:"Aquecer/Arrefecer",off:"Desligado"}}}},cover:{data:{show_buttons_control:"Botões de controlo?",show_position_control:"Controlo de posição?",show_tilt_position_control:"Controlo de inclinação?"}},fan:{data:{show_oscillate_control:"Controlo de oscilação?",show_percentage_control:"Controlo de percentagem?"}},generic:{data:{collapsible_controls:"Colapsar controlos quando desligado",color:"Cor",content_info:"Conteúdo",fill_container:"Preencher contentor",icon_animation:"Animar ícone quando ativo?",icon_color:"Cor do ícone",icon_type:"Tipo de ícone",layout:"Layout",primary_info:"Informação principal",secondary_info:"Informação secundária",use_entity_picture:"Usar imagem da entidade?"},selector:{alignment:{options:{center:"Centrado",default:"Alinhamento predefinido",end:"Fim",justify:"Justificado",start:"Início"}},icon_type:{options:{default:"Tipo predefinido","entity-picture":"Entidade de imagem",icon:"Ícone",none:"Nenhum"}},info:{options:{default:"Informações padrão","last-changed":"Última alteração","last-updated":"Última atualização",name:"Nome",none:"Nenhum",state:"Estado"}},layout:{options:{default:"Layout padrão",horizontal:"Layout horizontal",vertical:"Layout vertical"}}}},humidifier:{data:{show_target_humidity_control:"Controlo de humidade?"}},"legacy-template":{data:{badge_color:"Cor do crachá",badge_icon:"Icóne do crachá",multiline_secondary:"Secundária multilinha?",primary:"Informação principal",secondary:"Informação secundária"}},light:{data:{show_brightness_control:"Controlo de brilho?",show_color_control:"Controlo de cor?",show_color_temp_control:"Controlo de temperatura da cor?",use_light_color:"Usar cor da luz"}},lock:{lock:"Trancar",open:"Aberto",unlock:"Destrancar"},"media-player":{data:{media_controls:"Controlos de media",show_volume_level:"Mostrar nível do volume",use_media_artwork:"Usar arte do media",use_media_info:"Usar informação do media",volume_controls:"Controlos de volume"},selector:{media_controls:{options:{next:"Próxima faixa",on_off:"Ligar/Desligar",play_pause_stop:"Tocar/pausa/stop",previous:"Faixa anterior",repeat:"Modo repetir",shuffle:"Baralhar"}},volume_controls:{options:{volume_buttons:"Botões de volume",volume_mute:"Calar",volume_set:"Nível do volume"}}}},number:{data:{display_mode:"Modo de exibição"},selector:{display_mode:{options:{buttons:"Botões",default:"Por defeito (slider)",slider:"Deslizador"}}}},template:{data:{badge_color:"Cor do crachá",badge_icon:"Icóne do crachá",content:"Conteúdo",content_layout:"Layout do conteúdo",features_position:"Posição das funcionalidades",icon_double_tap_action:"Comportamento do duplo clique no ícone",icon_hold_action:"Comportamento de manter o ícone",icon_tap_action:"Comportamento ao pressionar o ícone",multiline_secondary:"Secundária multilinha?",primary:"Informação principal",secondary:"Informação secundária"},selector:{content_layout:{options:{horizontal:"Horizontal",vertical:"Vertical"}},features_position:{options:{bottom:"Em baixo",inline:"Em linha"},options_description:{bottom:"Apresenta todas as caraterísticas empilhadas",inline:"Apresenta as funcionalidades em duas colunas, começando ao lado do nome"}}}},title:{data:{subtitle:"Subtítulo",subtitle_tap_action:"Ação ao tocar no subtítulo",title:"Título",title_tap_action:"Ação ao tocar no título"}},update:{data:{show_buttons_control:"Botões de controlo?"}},vacuum:{data:{commands:"Comandos"},selector:{commands:{options:{clean_spot:"Limpar uma zona",locate:"Localizar",on_off:"Ligar/Desligar",return_home:"Regressar à base",start_pause:"Iniciar /pausa",stop:"Parar"}}}},weather:{data:{show_conditions:"Condições?",show_temperature:"Temperatura?"}}},chip:{"chip-picker":{add:"Adicionar ficha",chips:"Fichas",clear:"Limpar",edit:"Editar",select:"Selecionar ficha",types:{action:"Ação","alarm-control-panel":"Alarme",back:"Voltar",conditional:"Condicional",entity:"Entidade",light:"Iluminação",menu:"Menu",spacer:"Espaçador",template:"Modelo",weather:"Clima"}},conditional:{chip:"Ficha"},sub_element_editor:{title:"Editor de fichas"}}}}}),Sl=/* @__PURE__ */$t({default:()=>qr,editor:()=>Gr}),Tl=kt(()=>{qr={editor:Gr={badge:{template:{data:{content:"Conținut"}}},card:{"alarm-control-panel":{data:{states:"Statusuri disponibile"},selector:{states:{options:{armed_away:"Armează (plecat)",armed_custom_bypass:"Bypass personalizat",armed_home:"Armează (acasă)",armed_night:"Armat (noapte)",armed_vacation:"Armează (vacanță)"}}}},chips:{data:{alignment:"Aliniere"}},climate:{data:{hvac_modes:"Moduri HVAC",show_temperature_control:"Comenzi temperatură?"},selector:{hvac_modes:{options:{cool:"Răcire",dry:"Dezumidificare",fan_only:"Ventilare",heat:"Încălzire",heat_cool:"Încălzire / Răcire",off:"Oprit"}}}},cover:{data:{show_buttons_control:"Comenzi pentru control?",show_position_control:"Comandă pentru poziție?",show_tilt_position_control:"Comandă pentru înclinare?"}},fan:{data:{show_oscillate_control:"Comandă oscilație?",show_percentage_control:"Comandă procent?"}},generic:{data:{collapsible_controls:"Restrângere la dezactivare",content_info:"Conținut",fill_container:"Umplere container",icon_color:"Culoare pictogramă",icon_type:"Tip pictogramă",layout:"Aranjare",primary_info:"Informație principală",secondary_info:"Informație secundară",use_entity_picture:"Imagine?"},selector:{alignment:{options:{center:"Centrat",default:"Aliniere implicită",end:"Dreapta",justify:"Umplere",start:"Stânga"}},icon_type:{options:{default:"Tip implicit","entity-picture":"Imagine",icon:"Pictogramă",none:"Niciuna"}},info:{options:{default:"Informație implicită","last-changed":"Ultima modificare","last-updated":"Ultima actulizare",name:"Nume",none:"Niciuna",state:"Stare"}},layout:{options:{default:"Aranjare implicită",horizontal:"Orizontală",vertical:"Verticală"}}}},humidifier:{data:{show_target_humidity_control:"Comenzi umiditate?"}},"legacy-template":{data:{badge_color:"Culoare insignă",badge_icon:"Pictogramă insignă",multiline_secondary:"Informație secundară pe mai multe linii?",primary:"Informație principală",secondary:"Informație secundară"}},light:{data:{show_brightness_control:"Comandă pentru strălucire?",show_color_control:"Comandă pentru culoare?",show_color_temp_control:"Comandă pentru temperatură de culoare?",use_light_color:"Folosește culoarea luminii"}},lock:{lock:"Încuie",open:"Deschide",unlock:"Descuie"},"media-player":{data:{media_controls:"Comenzi media",show_volume_level:"Nivel volum",use_media_artwork:"Grafică media",use_media_info:"Informații media",volume_controls:"Comenzi volum"},selector:{media_controls:{options:{next:"Pista următoare",on_off:"Pornit/Oprit",play_pause_stop:"Redare/Pauză/Stop",previous:"Pista anterioară",repeat:"Mod repetare",shuffle:"Amestecare"}},volume_controls:{options:{volume_buttons:"Comenzi volum",volume_mute:"Dezactivare sunet",volume_set:"Nivel volum"}}}},template:{data:{badge_color:"Culoare insignă",badge_icon:"Pictogramă insignă",content:"Conținut",content_layout:"Dispunerea conținutului",features_position:"Poziția funcționalităților",icon_double_tap_action:"Comportament la dubla atingere a pictogramei",icon_hold_action:"Comportament la menținere a pictogramei",icon_tap_action:"Acțiune la atingerea iconiței",multiline_secondary:"Informație secundară pe mai multe linii?",primary:"Informație principală",secondary:"Informație secundară"},selector:{content_layout:{options:{horizontal:"Orizontală",vertical:"Verticală"}},features_position:{options:{bottom:"Jos",inline:"În linie"},options_description:{bottom:"Afișează toate funcționalitățile una sub alta"}}}},title:{data:{subtitle:"Subtitlu",title:"Titlu"}},update:{data:{show_buttons_control:"Comenzi control?"}},vacuum:{data:{commands:"Comenzi"},selector:{commands:{options:{clean_spot:"Curățare loc",locate:"Localizare",return_home:"Întoarcere acasă",start_pause:"Start/pauză",stop:"Stop"}}}},weather:{data:{show_conditions:"Condiții?",show_temperature:"Temperatură?"}}},chip:{"chip-picker":{add:"Adaugă jeton",chips:"Jetoane",clear:"Șterge",edit:"Modifică",select:"Alege jeton",types:{action:"Acțiune","alarm-control-panel":"Alarmă",back:"Înapoi",conditional:"Condițional",entity:"Entitate",light:"Lumină",menu:"Meniu",template:"Șablon",weather:"Vreme"}},conditional:{chip:"Jeton"},sub_element_editor:{title:"Editor jeton"}}}}}),zl=/* @__PURE__ */$t({card:()=>Yr,default:()=>Xr,editor:()=>Wr}),Ml=kt(()=>{Xr={card:Yr={not_found:"Сущность не найдена"},editor:Wr={badge:{template:{data:{content:"Содержимое",label:"Ярлык"}}},card:{"alarm-control-panel":{data:{states:"Доступные состояния"},selector:{states:{options:{armed_away:"Охрана (не дома)",armed_custom_bypass:"Охрана с исключениями",armed_home:"Охрана (дома)",armed_night:"Охрана (ночь)",armed_vacation:"Охрана (отпуск)"}}}},chips:{data:{alignment:"Выравнивание"}},climate:{data:{hvac_modes:"Режимы работы",show_temperature_control:"Управлять целевой температурой?"},selector:{hvac_modes:{options:{auto:"Автоматический",cool:"Охлаждение",dry:"Осушение",fan_only:"Вентиляция",heat:"Обогрев",heat_cool:"Обогрев / Охлаждение",off:"Выключено"}}}},cover:{data:{show_buttons_control:"Добавить кнопки управления?",show_position_control:"Управлять позицией?",show_tilt_position_control:"Управлять наклоном?"}},empty:{no_config_options:"Эта карточка не имеет опций конфигурации."},fan:{data:{show_direction_control:"Направление?",show_oscillate_control:"Oscillate control?",show_percentage_control:"Управлять процентами?"}},generic:{data:{collapsible_controls:"Сворачивать элементы управления при выключении",color:"Цвет",content_info:"Содержимое",fill_container:"Заполнение",icon_animation:"Анимировать иконку, когда активна?",icon_color:"Цвет иконки",icon_type:"Тип иконки",layout:"Расположение",primary_info:"Основная информация",secondary_info:"Второстепенная информация",use_entity_picture:"Использовать изображение объекта?"},selector:{alignment:{options:{center:"По центру",default:"Выравнивание по умолчанию",end:"К концу",justify:"На всю ширину",start:"К началу"}},icon_type:{options:{default:"По умолчанию","entity-picture":"Изображение",icon:"Иконка",none:"Нет"}},info:{options:{default:"По умолчанию","last-changed":"Последнее изменение","last-updated":"Последнее обновление",name:"Имя",none:"Нет",state:"Статус"}},layout:{options:{default:"Расположение по умолчанию",horizontal:"Горизонтальное расположение",vertical:"Вертикальное расположение"}}}},humidifier:{data:{show_target_humidity_control:"Управлять целевым уровенем влажности?"}},"legacy-template":{data:{badge_color:"Цвет значка",badge_icon:"Иконка значка",multiline_secondary:"Многострочная Второстепенная информация?",primary:"Основная информация",secondary:"Второстепенная информация"}},light:{data:{show_brightness_control:"Управлять яркостью?",show_color_control:"Управлять цветом?",show_color_temp_control:"Управлять цветовой температурой?",use_light_color:"Использовать текущий цвет света"}},lock:{lock:"Закрыто",open:"Открыто",unlock:"Разблокировано"},"media-player":{data:{media_controls:"Управление медиа-устройством",show_volume_level:"Показать уровень громкости",use_media_artwork:"Использовать обложку с медиа-устройства",use_media_info:"Использовать информацию с медиа-устройства",volume_controls:"Регулятор громкости"},selector:{media_controls:{options:{next:"Следующий трек",on_off:"Включение/выключение",play_pause_stop:"Воспроизведение/пауза/остановка",previous:"Предыдущий трек",repeat:"Режим повтора",shuffle:"Перемешивание"}},volume_controls:{options:{volume_buttons:"Кнопки громкости",volume_mute:"Без звука",volume_set:"Уровень громкости"}}}},number:{data:{display_mode:"Режим отображения"},selector:{display_mode:{options:{buttons:"Кнопки",default:"Стандартно (слайдер)",slider:"Слайдер"}}}},template:{data:{badge_color:"Цвет значка",badge_icon:"Иконка значка",content:"Содержимое",content_layout:"Макет содержимого",features_position:"Расположение функций",icon_double_tap_action:"При двойном нажатии на иконку",icon_hold_action:"При длительном нажатии на иконку",icon_tap_action:"При нажатии на иконку",multiline_secondary:"Многострочная Второстепенная информация?",primary:"Основная информация",secondary:"Второстепенная информация"},selector:{content_layout:{options:{horizontal:"Горизонтальный",vertical:"Вертикальный"}},features_position:{options:{bottom:"Снизу",inline:"В ряд"},options_description:{bottom:"Все функции отображаются в стопку",inline:"Функции отображаются в два столбца, начиная рядом с названием"}}}},title:{data:{subtitle:"Подзаголовок",subtitle_tap_action:"Действие при нажатии на подзаголовок",title:"Заголовок",title_tap_action:"Действие при нажатии на заголовок"}},update:{data:{show_buttons_control:"Кнопки управления?"}},vacuum:{data:{commands:"Команды"},selector:{commands:{options:{clean_spot:"Местная уборка",locate:"Найти",on_off:"Включить/выключить",return_home:"Вернуть к док-станции",start_pause:"Запуск/Пауза",stop:"Остановить"}}}},weather:{data:{show_conditions:"Условия?",show_temperature:"Температура?"}}},chip:{"chip-picker":{add:"Добавить мини-карточку",chips:"Мини-карточки",clear:"Очистить",edit:"Изменить",select:"Выбрать мини-карточку",types:{action:"Действие","alarm-control-panel":"Тревога",back:"Назад",conditional:"Условия",entity:"Объект",light:"Освещение",menu:"Меню",quickbar:"Панель быстрого доступа",spacer:"Пробел",template:"Шаблон",weather:"Погода"}},conditional:{chip:"Мини-карточка"},sub_element_editor:{title:"Редактор мини-карточек"}}}}}),Il=/* @__PURE__ */$t({card:()=>Zr,default:()=>ts,editor:()=>Jr,migration:()=>Qr}),Pl=kt(()=>{ts={card:Zr={not_found:"Entita nenájdená"},editor:Jr={badge:{template:{data:{content:"Obsah",label:"Nápis"},data_description:{area:"Používa sa v šablónach",entity:"Používa sa v šablónach a interakciách"}}},card:{"alarm-control-panel":{data:{states:"Dostupné stavy"},selector:{states:{options:{armed_away:"Zaistiť pri odchode",armed_custom_bypass:"Prispôsobené vylúčenie",armed_home:"Zaistiť doma",armed_night:"Zaistiť na noc",armed_vacation:"Zaistiť na dovolenku"}}}},chips:{data:{alignment:"Zarovnanie"}},climate:{data:{hvac_modes:"HVAC mód",show_temperature_control:"Ovládanie teploty?"},selector:{hvac_modes:{options:{auto:"Auto",cool:"Chladenie",dry:"Sušenie",fan_only:"Iba ventilátor",heat:"Kúrenie",heat_cool:"Vykurovanie / Chladenie",off:"Neaktívny"}}}},cover:{data:{show_buttons_control:"Zobraziť ovládacie tlačidlá?",show_position_control:"Ovládanie pozície?",show_tilt_position_control:"Ovládanie natočenia?"}},empty:{no_config_options:"Táto karta nemá žiadne možnosti konfigurácie."},fan:{data:{show_direction_control:"Ovládanie smeru?",show_oscillate_control:"Ovládanie oscilácie?",show_percentage_control:"Ovládanie rýchlosti v percentách?"}},generic:{data:{area:"Oblasť",collapsible_controls:"Zbaliť ovládacie prvky, keď je vypnuté",color:"Farba",content_info:"Obsah",fill_container:"Vyplniť priestor",icon_animation:"Animovať ikonu, keď je aktívna?",icon_color:"Farba ikony",icon_type:"Typ ikony",layout:"Rozloženie",picture:"Obrázok",primary_info:"Základné info",secondary_info:"Doplnkové info",use_entity_picture:"Použiť obrázok entity?"},data_description:{picture:"Ak je nastavené, nahradí ikonu."},sections:{badge:{name:"Odznak"},content:{name:"Obsah"},context:{name:"Kontext"},features:{name:"Funkcie"},interactions:{name:"Interakcie"},layout:{name:"Rozloženie"}},selector:{alignment:{options:{center:"Stred",default:"Predvolené zarovnanie",end:"Koniec",justify:"Vyplniť",start:"Začiatok"}},icon_type:{options:{default:"Predvolený typ","entity-picture":"Obrázok entity",icon:"Ikona",none:"Žiadny"}},info:{options:{default:"Predvolené informácie","last-changed":"Posledná zmena","last-updated":"Posledná aktualizácia",name:"Názov",none:"Žiadna",state:"Stav"}},layout:{options:{default:"Predvolené rozloženie",horizontal:"Vodorovné rozloženie",vertical:"Zvislé rozloženie"}}}},humidifier:{data:{show_target_humidity_control:"Ovládanie vlhkosti?"}},"legacy-template":{data:{badge_color:"Farba odznaku",badge_icon:"Ikona odznaku",multiline_secondary:"Povoliť viacriadkové doplnkové informácie",primary:"Základné info",secondary:"Doplnkové info"},data_description:{entity:"Používa sa v šablónach a interakciách"}},light:{data:{show_brightness_control:"Ovládanie jasu?",show_color_control:"Ovládanie farby?",show_color_temp_control:"Ovládanie teploty farby?",use_light_color:"Použiť farbu svetla"}},lock:{lock:"Zamknuté",open:"Otvorené",unlock:"Odomknuté"},"media-player":{data:{media_controls:"Ovládanie média",show_volume_level:"Zobraziť úroveň hlasitosti",use_media_artwork:"Použiť obrázok z média",use_media_info:"Použiť info o médiu",volume_controls:"Ovládanie hlasitosti"},selector:{media_controls:{options:{next:"Ďalšia",on_off:"Zap / Vyp",play_pause_stop:"Spustiť/pauza/stop",previous:"Predchádzajúca",repeat:"Opakovať",shuffle:"Premiešať"}},volume_controls:{options:{volume_buttons:"Tlačidlá hlasitosti",volume_mute:"Stlmiť",volume_set:"Úroveň hlasitosti"}}}},number:{data:{display_mode:"Režim zobrazenia"},selector:{display_mode:{options:{buttons:"Tlačidlá",default:"Predvolené (posúvač)",slider:"Posúvač"}}}},template:{data:{area:"Oblasť",badge_color:"Farba odznaku",badge_icon:"Ikona odznaku",badge_text:"Text odznaku",content:"Obsah",content_layout:"Rozloženie obsahu",features_position:"Poloha funkcií",icon_double_tap_action:"Správanie dvojitého klepnutia na ikonu",icon_hold_action:"Správanie pri podržaní ikony",icon_tap_action:"Správanie klepnutia na ikonu",multiline_secondary:"Povoliť viacriadkové doplnkové informácie",primary:"Základné info",secondary:"Doplnkové info"},data_description:{area:"Používa sa v šablónach a funkciách",badge_text:"Ak je nastavené, nahradí ikonu.",entity:"Používa sa v šablónach, interakciách a funkciách",multiline_secondary:"Karta môže byť vyššia, aby sa do nej vošiel text, a nemusí byť vždy zarovnaná s mriežkovým systémom."},selector:{content_layout:{options:{horizontal:"Horizontálny",vertical:"Vertikálny"}},features_position:{options:{bottom:"Spodné",inline:"Inline"},options_description:{bottom:"Zobrazuje všetky funkcie na sebe",inline:"Zobrazuje prvky v dvoch stĺpcoch, počnúc stĺpcom vedľa názvu"}}}},title:{data:{alignment:"Zarovnanie",subtitle:"Podnadpis",subtitle_tap_action:"Akcia klepnutia na titulky",title:"Nadpis",title_tap_action:"Akcia klepnutia na názov"}},update:{data:{show_buttons_control:"Zobraziť ovládacie tlačidlá?"}},vacuum:{data:{commands:"Príkazy"},selector:{commands:{options:{clean_spot:"Vyčistiť miesto",locate:"Lokalizovať",on_off:"Zapnúť/Vypnúť",return_home:"Návrat domov",start_pause:"Štart/pauza",stop:"Zastaviť"}}}},weather:{data:{show_conditions:"Zobraziť podmienky?",show_temperature:"Zobraziť teplotu?"}}},chip:{"chip-picker":{add:"Pridať štítok",chips:"Štítky",clear:"Vymazať",edit:"Editovať",select:"Vybrať štítok",types:{action:"Akcia","alarm-control-panel":"Alarm",back:"Späť",conditional:"Podmienené",entity:"Entita",light:"Svetlo",menu:"Menu",quickbar:"Rýchla lišta",spacer:"Medzera",template:"Šablóna",weather:"Počasie"}},conditional:{chip:"Čip"},sub_element_editor:{title:"Editor štítkov"}}},migration:Qr={description:"Nastavenie vašej karty bolo prenesené do novej verzie. Viac informácií o zmenách nájdete na {link}.",ok:"Ok",post:"príspevku na GitHub",revert:"Vrátiť späť",title:"Karta aktualizovaná"}}}),jl=/* @__PURE__ */$t({card:()=>es,default:()=>ns,editor:()=>os}),Nl=kt(()=>{ns={card:es={not_found:"Entiteta ni najdena"},editor:os={badge:{template:{data:{content:"Vsebina"}}},card:{"alarm-control-panel":{data:{states:"Stanja na voljo"},selector:{states:{options:{armed_away:"Vklopi odsoten",armed_custom_bypass:"Izjeme po meri",armed_home:"Vklopi doma",armed_night:"Vklopi nočni način"}}}},chips:{data:{alignment:"Poravnava"}},climate:{data:{hvac_modes:"HVAC načini",show_temperature_control:"Nadzor temperature?"},selector:{hvac_modes:{options:{auto:"Samodejno",cool:"Mrzlo",dry:"Suho",fan_only:"Samo ventilacija",heat:"Ogrevanje",heat_cool:"Ogrevanje/Hlajenje",off:"Izklopljeno"}}}},cover:{data:{show_buttons_control:"Gumbi za upravljanje?",show_position_control:"Nadzor položaja?",show_tilt_position_control:"Nadzor nagiba?"}},fan:{data:{show_oscillate_control:"Kontrola nihanja?",show_percentage_control:"Kontrola v odstotkih?"}},generic:{data:{collapsible_controls:"Strni kontrolnike, ko so izklopljeni",content_info:"Vsebina",fill_container:"Zapolnitev prostora",icon_animation:"Animacija ikone, ko je aktivna?",icon_color:"Barva ikone",icon_type:"Vrsta ikone",layout:"Postavitev",primary_info:"Primarna informacija",secondary_info:"Sekundarna informacija",use_entity_picture:"Uporabi sliko entitete?"},selector:{alignment:{options:{center:"Center",default:"Privzeta poravnava",end:"Konec",justify:"Poravnava",start:"Pričetek"}},icon_type:{options:{default:"Privzeta vrsta","entity-picture":"Slika entitete",icon:"Ikona",none:"Brez"}},info:{options:{default:"Privzete informacije","last-changed":"Zadnja sprememba","last-updated":"Zadnja posodobitev",name:"Naziv",none:"Brez",state:"Stanje"}},layout:{options:{default:"Privzeta postavitev",horizontal:"Horizontalna postavitev",vertical:"Vertikalna postavitev"}}}},humidifier:{data:{show_target_humidity_control:"Nadzor vlažnosti?"}},"legacy-template":{data:{badge_color:"Barva značke",badge_icon:"Ikona značke",multiline_secondary:"Večvrstični sekundarni?",primary:"Primarna informacija",secondary:"Sekundarna informacija"}},light:{data:{show_brightness_control:"Nadzor svetlosti?",show_color_control:"Nadzor barv?",show_color_temp_control:"Nadzor temperature barve?",use_light_color:"Uporabi svetlo barvo"}},lock:{lock:"Zaklepanje",open:"Odprto",unlock:"Odkleni"},"media-player":{data:{media_controls:"Nadzor medijev",show_volume_level:"Pokaži raven glasnosti",use_media_artwork:"Uporabite medijsko umetniško delo",use_media_info:"Uporabite informacije o medijih",volume_controls:"Kontrole glasnosti"},selector:{media_controls:{options:{next:"Naslednja skladba",on_off:"Vklop/izklop",play_pause_stop:"Predvajaj/pavza/ustavi",previous:"Prejšnja skladba",repeat:"Ponavljajoči način",shuffle:"Naključno"}},volume_controls:{options:{volume_buttons:"Gumbi za glasnost",volume_mute:"Tiho",volume_set:"Raven glasnosti"}}}},number:{data:{display_mode:"Način prikaza"},selector:{display_mode:{options:{buttons:"Gumbi",default:"Privzeto (drsnik)",slider:"Drsnik"}}}},template:{data:{badge_color:"Barva značke",badge_icon:"Ikona značke",content:"Vsebina",content_layout:"Postavitev vsebine",features_position:"Položaj značilnosti",icon_double_tap_action:"Obnašanje ob dvojnemu dotiku ikone",icon_hold_action:"Obnašanje pri držanju ikone",icon_tap_action:"Obnašanje ob dotiku ikone",multiline_secondary:"Večvrstični sekundarni?",primary:"Primarna informacija",secondary:"Sekundarna informacija"},selector:{content_layout:{options:{horizontal:"Vodoravno",vertical:"Navpično"}},features_position:{options:{bottom:"Na dnu",inline:"V vrstici"},options_description:{bottom:"Prikaže vse značilnosti zložene"}}}},title:{data:{subtitle:"Podnaslov",subtitle_tap_action:"Dejanje dotika podnapisov",title:"Naziv",title_tap_action:"Dejanje dotika naslova"}},update:{data:{show_buttons_control:"Gumbi za upravljanje?"}},vacuum:{data:{commands:"Ukazi"},selector:{commands:{options:{clean_spot:"Očisti točko",locate:"Poiščite",on_off:"Vklop/izklop",return_home:"Vrni se domov",start_pause:"Začetek/Premor",stop:"Ustavi"}}}},weather:{data:{show_conditions:"Pogoji?",show_temperature:"Temperatura?"}}},chip:{"chip-picker":{add:"Dodaj čip",chips:"Čipi",clear:"Pobriši",edit:"Uredi",select:"Izbira čipa",types:{action:"Dejanje","alarm-control-panel":"Alarm",back:"Nazaj",conditional:"Pogojno",entity:"Entiteta",light:"Svetloba",menu:"Meni",spacer:"Distančnik",template:"Predloga",weather:"Vreme"}},conditional:{chip:"Ćiš"},sub_element_editor:{title:"Urejevalnik čipov"}}}}}),Ol=/* @__PURE__ */$t({card:()=>is,default:()=>ss,editor:()=>as,migration:()=>rs}),Bl=kt(()=>{ss={card:is={not_found:"Entitet nije pronađen"},editor:as={badge:{template:{data:{content:"Sadržaj",label:"Oznaka"},data_description:{area:"Koristi se u šablonima",entity:"Koristi se u šablonima i interakcijama"}}},card:{"alarm-control-panel":{data:{states:"Dostupna stanja"},selector:{states:{options:{armed_away:"Režim van kuće",armed_custom_bypass:"Prilagođeni režim",armed_home:"Kućni režim",armed_night:"Noćni režim",armed_vacation:"Režim odmora"}}}},chips:{data:{alignment:"Poravnanje"}},climate:{data:{hvac_modes:"HVAC režimi",show_temperature_control:"Kontrola temperature?"},selector:{hvac_modes:{options:{auto:"Automatski",cool:"Hlađanje",dry:"Odvlaživanje",fan_only:"Samo ventilator",heat:"Grejanje",heat_cool:"Grejanje/Hlađenje",off:"Isključeno"}}}},cover:{data:{show_buttons_control:"Kontrolna dugmad?",show_position_control:"Kontrola pozicije?",show_tilt_position_control:"Kontrola nagiba?"}},empty:{no_config_options:"Ova kartica nema opcije za konfiguraciju."},fan:{data:{show_direction_control:"Kontrola smera?",show_oscillate_control:"Kontrola oscilacije?",show_percentage_control:"Kontrola procenta?"}},generic:{data:{area:"Prostorija",collapsible_controls:"Skupi kontrole pri isključenju",color:"Boja",content_info:"Sadržaj",fill_container:"Popuni prostor",icon_animation:"Animiraj ikonu kada je aktivna?",icon_color:"Boja ikone",icon_type:"Tip ikone",layout:"Raspored",picture:"Slika",primary_info:"Osnovne informacije",secondary_info:"Dodatne informacije",use_entity_picture:"Koristi sliku entiteta?"},data_description:{picture:"Ako je podešeno, zameniće ikonu."},sections:{badge:{name:"Bedž"},content:{name:"Sadržaj"},context:{name:"Kontekst"},features:{name:"Funkcije"},interactions:{name:"Interakcije"},layout:{name:"Raspored"}},selector:{alignment:{options:{center:"Centrirano",default:"Podrazumevano poravnanje",end:"Kraj",justify:"Obostrano",start:"Početak"}},icon_type:{options:{default:"Podrazumevani tip","entity-picture":"Slika entiteta",icon:"Ikona",none:"Bez ikone"}},info:{options:{default:"Podrazumevane informacije","last-changed":"Poslednja promena","last-updated":"Poslednje ažuriranje",name:"Naziv",none:"Bez informacija",state:"Stanje"}},layout:{options:{default:"Podrazumevani raspored",horizontal:"Horizontalni raspored",vertical:"Vertikalni raspored"}}}},humidifier:{data:{show_target_humidity_control:"Kontrola vlažnosti?"}},"legacy-template":{data:{badge_color:"Boja bedža",badge_icon:"Ikona bedža",multiline_secondary:"Dozvoli sekundarne informacije u više redova",primary:"Primarne informacije",secondary:"Sekundarne informacije"},data_description:{entity:"Koristi se u šablonima i interakcijama"}},light:{data:{show_brightness_control:"Kontrola osvetljenosti?",show_color_control:"Kontrola boje?",show_color_temp_control:"Kontrola temperature boje?",use_light_color:"Koristi boju svetla"}},lock:{lock:"Zaključaj",open:"Otvori",unlock:"Otključaj"},"media-player":{data:{media_controls:"Kontrole medija",show_volume_level:"Prikaži nivo jačine zvuka",use_media_artwork:"Koristi omot albuma",use_media_info:"Koristi informacije o mediju",volume_controls:"Kontrola jačine zvuka"},selector:{media_controls:{options:{next:"Sledeća numera",on_off:"Uključi/isključi",play_pause_stop:"Reprodukuj/pauziraj/zaustavi",previous:"Prethodna numera",repeat:"Režim ponavljanja",shuffle:"Nasumična reprodukcija"}},volume_controls:{options:{volume_buttons:"Dugmad za jačinu zvuka",volume_mute:"Priguši zvuk",volume_set:"Nivo jačine zvuka"}}}},number:{data:{display_mode:"Režim prikaza"},selector:{display_mode:{options:{buttons:"Dugmad",default:"Podrazumevano (klizač)",slider:"Klizač"}}}},template:{data:{area:"Prostorija",badge_color:"Boja bedža",badge_icon:"Ikona bedža",badge_text:"Tekst bedža",content:"Sadržaj",content_layout:"Raspored sadržaja",features_position:"Pozicija dodataka",icon_double_tap_action:"Dvostruki dodir ikone",icon_hold_action:"Dugi dodir ikone",icon_tap_action:"Jednostruki dodir ikone",multiline_secondary:"Dozvoli sekundarne informacije u više redova",primary:"Primarne informacije",secondary:"Sekundarne informacije"},data_description:{area:"Koristi se u šablonima i funkcijama",badge_text:"Ako je podešeno, zameniće ikonu.",entity:"Koristi se u šablonima, interakcijama i funkcijama",multiline_secondary:"Kartica može biti viša kako bi tekst stao i neće uvek biti poravnata sa mrežom."},selector:{content_layout:{options:{horizontal:"Horizontalno",vertical:"Vertikalno"}},features_position:{options:{bottom:"Dole",inline:"U liniji"},options_description:{bottom:"Prikaz svih funkcija poređanih jedna ispod druge",inline:"Prikaz funkcija u dve kolone, počevši od naziva"}}}},title:{data:{alignment:"Poravnanje",subtitle:"Podnaslov",subtitle_tap_action:"Akcija na dodir podnaslova",title:"Naslov",title_tap_action:"Akcija na dodir naslova"}},update:{data:{show_buttons_control:"Kontrolna dugmad?"}},vacuum:{data:{commands:"Komande"},selector:{commands:{options:{clean_spot:"Lokalno usisavanje",locate:"Lociraj usisivač",on_off:"Uključi/isključi",return_home:"Povratak na bazu",start_pause:"Pokreni/Pauziraj",stop:"Zaustavi"}}}},weather:{data:{show_conditions:"Vremenske prilike?",show_temperature:"Temperatura?"}}},chip:{"chip-picker":{add:"Dodaj čip",chips:"Čipovi",clear:"Poništi",edit:"Izmeni",select:"Izaberi čip",types:{action:"Akcija","alarm-control-panel":"Alarm",back:"Nazad",conditional:"Uslovni element",entity:"Entitet",light:"Svetlo",menu:"Meni",quickbar:"Brza traka",spacer:"Razmak",template:"Šablon",weather:"Vremenske prilike"}},conditional:{chip:"Čip"},sub_element_editor:{title:"Editor čipova"}}},migration:rs={description:"Konfiguracija vaše kartice je migrirana na novu verziju. Više informacija o izmenama možete pronaći na {link}.",ok:"U redu",post:"GitHub objavi",revert:"Vrati prethodno",title:"Kartica je ažurirana"}}}),Dl=/* @__PURE__ */$t({card:()=>ls,default:()=>ds,editor:()=>cs,migration:()=>us}),Hl=kt(()=>{ds={card:ls={not_found:"Ентитет није пронађен"},editor:cs={badge:{template:{data:{content:"Садржај",label:"Ознака"},data_description:{area:"Користи се у шаблонима",entity:"Користи се у шаблонима и интеракцијама"}}},card:{"alarm-control-panel":{data:{states:"Доступна стања"},selector:{states:{options:{armed_away:"Режим одсуства",armed_custom_bypass:"Прилагођени заобилазак",armed_home:"Кућни режим",armed_night:"Ноћни режим",armed_vacation:"Режим одмора"}}}},chips:{data:{alignment:"Поравнање"}},climate:{data:{hvac_modes:"„HVAC“ режими",show_temperature_control:"Контрола температуре?"},selector:{hvac_modes:{options:{auto:"Аутоматски",cool:"Хлађење",dry:"Одвлаживање",fan_only:"Само вентилатор",heat:"Грејање",heat_cool:"Грејање/Хлађење",off:"Искључено"}}}},cover:{data:{show_buttons_control:"Контролна дугмад?",show_position_control:"Контрола позиције?",show_tilt_position_control:"Контрола нагиба?"}},empty:{no_config_options:"Ова картица нема опције за конфигурацију."},fan:{data:{show_direction_control:"Контрола смера?",show_oscillate_control:"Контрола осцилације?",show_percentage_control:"Контрола процента?"}},generic:{data:{area:"Просторија",collapsible_controls:"Скупи контроле при искључењу",color:"Боја",content_info:"Садржај",fill_container:"Попуни простор",icon_animation:"Анимирај икону када је активна?",icon_color:"Боја иконе",icon_type:"Тип иконе",layout:"Распоред",picture:"Слика",primary_info:"Оснивне информације",secondary_info:"Додатне информације",use_entity_picture:"Користи слику ентитета?"},data_description:{picture:"Ако је подешено, замениће икону."},sections:{badge:{name:"Беџ"},content:{name:"Садржај"},context:{name:"Контекст"},features:{name:"Функције"},interactions:{name:"Интеракције"},layout:{name:"Распоред"}},selector:{alignment:{options:{center:"Центрирано",default:"Подразумевано поравнање",end:"Крај",justify:"Обострано",start:"Почетак"}},icon_type:{options:{default:"Подразумевани тип","entity-picture":"Слика ентитета",icon:"Икона",none:"Без иконе"}},info:{options:{default:"Подразумеване информације","last-changed":"Последња промена","last-updated":"Последње ажурирање",name:"Назив",none:"Без информација",state:"Стање"}},layout:{options:{default:"Подразумевани распоред",horizontal:"Хоризонтални распоред",vertical:"Вертикални распоред"}}}},humidifier:{data:{show_target_humidity_control:"Контрола влажности?"}},"legacy-template":{data:{badge_color:"Боја беџа",badge_icon:"Икона беџа",multiline_secondary:"Дозволи секундарне информације у више редова",primary:"Примарне информације",secondary:"Секундарне информације"},data_description:{entity:"Користи се у шаблонима и интеракцијама"}},light:{data:{show_brightness_control:"Контрола осветљености?",show_color_control:"Контрола боје?",show_color_temp_control:"Контрола температуре боје?",use_light_color:"Користи боју светла"}},lock:{lock:"Закључај",open:"Отвори",unlock:"Откључај"},"media-player":{data:{media_controls:"Контроле медија",show_volume_level:"Прикажи ниво јачине звука",use_media_artwork:"Користи омот албума",use_media_info:"Користи информације о медију",volume_controls:"Контрола јачине звука"},selector:{media_controls:{options:{next:"Следећа нумера",on_off:"Укључи/искључи",play_pause_stop:"Репродукуј/паузирај/заустави",previous:"Претходна нумера",repeat:"Режим понављања",shuffle:"Насумична репродукција"}},volume_controls:{options:{volume_buttons:"Дугмад за јачину звука",volume_mute:"Пригуши звук",volume_set:"Ниво јачине звука"}}}},number:{data:{display_mode:"Режим приказа"},selector:{display_mode:{options:{buttons:"Дугмад",default:"Подразумевано (клизач)",slider:"Клизач"}}}},template:{data:{area:"Просторија",badge_color:"Боја беџа",badge_icon:"Икона беџа",badge_text:"Текст беџа",content:"Садржај",content_layout:"Распоред садржаја",features_position:"Позиција функција",icon_double_tap_action:"Двоструки додир иконе",icon_hold_action:"Дуги додир иконе",icon_tap_action:"Једноструки додир иконе",multiline_secondary:"Дозволи секундарне информације у више редова",primary:"Примарне информације",secondary:"Секундарне информације"},data_description:{area:"Користи се у шаблонима и функцијама",badge_text:"Ако је подешено, замениће икону.",entity:"Користи се у шаблонима, интеракцијама и функцијама",multiline_secondary:"Картица може бити виша како би текст стао и неће увек бити поравната са мрежом."},selector:{content_layout:{options:{horizontal:"Хоризонтално",vertical:"Вертикално"}},features_position:{options:{bottom:"Доле",inline:"У линији"},options_description:{bottom:"Приказ свих функција поређаних једна испод друге",inline:"Приказ функција у две колоне, почевши од назива"}}}},title:{data:{alignment:"Поравнање",subtitle:"Поднаслов",subtitle_tap_action:"Акција на додир поднаслова",title:"Наслов",title_tap_action:"Акција на додир наслова"}},update:{data:{show_buttons_control:"Контролна дугмад?"}},vacuum:{data:{commands:"Команде"},selector:{commands:{options:{clean_spot:"Локално усисавање",locate:"Лоцирај усисивач",on_off:"Укључи/искључи",return_home:"Повратак на базу",start_pause:"Покрени/паузирај",stop:"Стоп"}}}},weather:{data:{show_conditions:"Временске прилике?",show_temperature:"Температура?"}}},chip:{"chip-picker":{add:"Додај чип",chips:"Чипови",clear:"Поништи",edit:"Измени",select:"Изабери чип",types:{action:"Акција","alarm-control-panel":"Аларм",back:"Назад",conditional:"Условни елемент",entity:"Ентитет",light:"Светло",menu:"Мени",quickbar:"Брза трака",spacer:"Размак",template:"Шаблон",weather:"Временске прилике"}},conditional:{chip:"Чип"},sub_element_editor:{title:"Едитор чипова"}}},migration:us={description:"Конфигурација ваше картице је мигрирана на нову верзију. Више информација о изменама можете пронаћи на {link}.",ok:"У реду",post:"„GitHub“ објави",revert:"Врати претходно",title:"Картица је ажурирана"}}}),Ll=/* @__PURE__ */$t({card:()=>hs,default:()=>fs,editor:()=>ps,migration:()=>ms}),Rl=kt(()=>{fs={card:hs={not_found:"Enheten hittades inte"},editor:ps={badge:{template:{data:{content:"Innehåll",label:"Etikett"},data_description:{area:"Används i mallar",entity:"Används i mallar och interaktioner"}}},card:{"alarm-control-panel":{data:{states:"Tillgängliga tillstånd"},selector:{states:{options:{armed_away:"Larma bortaläge",armed_custom_bypass:"Larm förbikopplat",armed_home:"Larma hemmaläge",armed_night:"Larma nattläge",armed_vacation:"Larma semesterläge"}}}},chips:{data:{alignment:"Justering"}},climate:{data:{hvac_modes:"HVAC-lägen",show_temperature_control:"Temperaturkontroll?"},selector:{hvac_modes:{options:{auto:"Auto",cool:"Kyla",dry:"Avfukta",fan_only:"Endast fläkt",heat:"Värme",heat_cool:"Värme/Kyla",off:"Av"}}}},cover:{data:{show_buttons_control:"Visa kontrollknappar?",show_position_control:"Visa positionskontroll?",show_tilt_position_control:"Visa lutningskontroll?"}},empty:{no_config_options:"Detta kort har inga konfigurationsalternativ."},fan:{data:{show_direction_control:"Riktningskontroll?",show_oscillate_control:"Kontroll för oscillera?",show_percentage_control:"Procentuell kontroll?"}},generic:{data:{area:"Område",collapsible_controls:"Dölj kontroller när enheten är av",color:"Färg",content_info:"Innehåll",fill_container:"Fyll container",icon_animation:"Animera ikonen när enheten är på?",icon_color:"Ikonens färg",icon_type:"Ikontyp",layout:"Layout",picture:"Bild",primary_info:"Primär information",secondary_info:"Sekundär information",use_entity_picture:"Använd enhetens bild?"},data_description:{picture:"Om det är inställt kommer den att ersätta ikonen."},sections:{badge:{name:"Märke"},content:{name:"Innehåll"},context:{name:"Kontext"},features:{name:"Funktioner"},interactions:{name:"Interaktioner"},layout:{name:"Layout"}},selector:{alignment:{options:{center:"Centrerad",default:"Standard (början)",end:"Slutet",justify:"Anpassa",start:"Starta"}},icon_type:{options:{default:"Standard typ","entity-picture":"Enhetsbild",icon:"Ikon",none:"Ingen"}},info:{options:{default:"Förvald information","last-changed":"Sist ändrad","last-updated":"Sist uppdaterad",name:"Namn",none:"Ingen",state:"Status"}},layout:{options:{default:"Standard",horizontal:"Horisontell",vertical:"Vertikal"}}}},humidifier:{data:{show_target_humidity_control:"Fuktkontroll?"}},"legacy-template":{data:{badge_color:"Färg på märke",badge_icon:"Märke ikon",multiline_secondary:"Tillåt sekundär information över flera rader",primary:"Primär information",secondary:"Sekundär information"},data_description:{entity:"Används i mallar och interaktioner"}},light:{data:{show_brightness_control:"Styr ljushet?",show_color_control:"Styr färg?",show_color_temp_control:"Färgtemperaturkontroll?",use_light_color:"Styr ljusets färg"}},lock:{lock:"Lås",open:"Öppna",unlock:"Lås upp"},"media-player":{data:{media_controls:"Mediakontroller",show_volume_level:"Volymkontroll",use_media_artwork:"Visa mediaomslag",use_media_info:"Använd media information",volume_controls:"Volymkontroller"},selector:{media_controls:{options:{next:"Nästa spår",on_off:"Slå på/av",play_pause_stop:"Spela/pausa/stoppa",previous:"Föregående spår",repeat:"Upprepa",shuffle:"Blanda"}},volume_controls:{options:{volume_buttons:"Volymknappar",volume_mute:"Ljud av",volume_set:"Volymnivå"}}}},number:{data:{display_mode:"Visningsläge"},selector:{display_mode:{options:{buttons:"Knappar",default:"Standard (skjutreglage)",slider:"Skjutreglage"}}}},template:{data:{area:"Område",badge_color:"Färg på märke",badge_icon:"Märke ikon",badge_text:"Emblem text",content:"Innehåll",content_layout:"Layout för innehåll",features_position:"Funktionsposition",icon_double_tap_action:"Beteende för dubbeltryck på ikonen",icon_hold_action:"Beteende för hållning på ikonen",icon_tap_action:"Beteende vid tryck på ikonen",multiline_secondary:"Tillåt sekundär information över flera rader",primary:"Primär information",secondary:"Sekundär information"},data_description:{area:"Används i mallar och funktioner",badge_text:"Om det är inställt kommer den att ersätta ikonen.",entity:"Används i mallar, interaktioner och funktioner",multiline_secondary:"Kortet kan vara högre för att få plats med texten och kommer inte alltid att passa in i rutnätet."},selector:{content_layout:{options:{horizontal:"Horisontell",vertical:"Vertikal"}},features_position:{options:{bottom:"Nederst",inline:"På rad"},options_description:{bottom:"Visar alla funktioner staplade",inline:"Visar funktioner i två kolumner, med början bredvid namnet"}}}},title:{data:{alignment:"Justering",subtitle:"Underrubrik",subtitle_tap_action:"Subtitle tap action",title:"Rubrik",title_tap_action:"Titel tryck åtgärd"}},update:{data:{show_buttons_control:"Visa kontrollknappar?"}},vacuum:{data:{commands:"Kommandon"},selector:{commands:{options:{clean_spot:"Rengör punkt",locate:"Lokalisera",on_off:"Slå av/på",return_home:"Återvänd hem",start_pause:"Starta/pausa",stop:"Stoppa"}}}},weather:{data:{show_conditions:"Förhållanden?",show_temperature:"Temperatur?"}}},chip:{"chip-picker":{add:"Lägg till chip",chips:"Chips",clear:"Rensa",edit:"Redigera",select:"Välj chip",types:{action:"Åtgärd","alarm-control-panel":"Alarm",back:"Bakåt",conditional:"Villkorad",entity:"Enhet",light:"Ljus",menu:"Meny",quickbar:"Snabbfält",spacer:"Avståndshållare",template:"Mall",weather:"Väder"}},conditional:{chip:"Chip"},sub_element_editor:{title:"Chipredigerare"}}},migration:ms={description:"Ditt korts konfiguration har migrerats till den nya versionen. Du hittar mer information om ändringarna på {link}.",ok:"Ok",post:"GitHub inlägget",revert:"Återställ",title:"Kort uppdaterat"}}}),Ul=/* @__PURE__ */$t({card:()=>_s,default:()=>vs,editor:()=>gs}),Vl=kt(()=>{vs={card:_s={not_found:"Varlık bulunamadı"},editor:gs={badge:{template:{data:{content:"İçerik",label:"Etiket"}}},card:{"alarm-control-panel":{data:{states:"Mevcut durumlar"},selector:{states:{options:{armed_away:"Dışarıda",armed_custom_bypass:"Özel atlatma",armed_home:"Evde",armed_night:"Geceyi etkinleştir",armed_vacation:"Dışarıda"}}}},chips:{data:{alignment:"Hizalama"}},climate:{data:{hvac_modes:"HVAC Modları",show_temperature_control:"Sıcaklık kontrolü?"},selector:{hvac_modes:{options:{auto:"Otomatik",cool:"Soğutma",dry:"Kuru",fan_only:"Sadece fan",heat:"Isıtma",heat_cool:"Isıtma / Soğutma",off:"Kapalı"}}}},cover:{data:{show_buttons_control:"Düğme kontrolleri?",show_position_control:"Pozisyon kontrolü?",show_tilt_position_control:"Eğim kontrolü?"}},empty:{no_config_options:"Bu kartın yapılandırma seçeneği yok."},fan:{data:{show_direction_control:"Yön kontrolü?",show_oscillate_control:"Salınım kontrolü?",show_percentage_control:"Yüzde kontrolü?"}},generic:{data:{collapsible_controls:"Kapalıyken kontrolleri daralt",color:"Renk",content_info:"İçerik",fill_container:"Alanı doldur",icon_animation:"Aktif olduğunda simgeyi hareket ettir?",icon_color:"Simge renki",icon_type:"İkon tipi",layout:"Düzen",primary_info:"Birinci bilgi",secondary_info:"İkinci bilgi",use_entity_picture:"Varlık resmi kullanılsın?"},selector:{alignment:{options:{center:"Ortala",default:"Varsayılan hizalama",end:"Sağa yasla",justify:"İki yana yasla",start:"Sola yasla"}},icon_type:{options:{default:"Varsayılan tip","entity-picture":"Varlık resmi",icon:"Simge",none:"Hiçbiri"}},info:{options:{default:"Varsayılan bilgi","last-changed":"Son Değişim","last-updated":"Son Güncelleme",name:"İsim",none:"None",state:"Durum"}},layout:{options:{default:"Varsayılan düzen",horizontal:"Yatay düzen",vertical:"Dikey düzen"}}}},humidifier:{data:{show_target_humidity_control:"Nem kontrolü?"}},"legacy-template":{data:{badge_color:"Rozet rengi",badge_icon:"Rozet simgesi",multiline_secondary:"İkinci bilgi çok satır olsun?",primary:"Birinci bilgi",secondary:"İkinci bilgi"}},light:{data:{show_brightness_control:"Parlaklık kontrolü?",show_color_control:"Renk kontrolü?",show_color_temp_control:"Renk ısısı kontrolü?",use_light_color:"Işık rengini kullan"}},lock:{lock:"Kilitle",open:"Aç",unlock:"Kilidi aç"},"media-player":{data:{media_controls:"Medya kontrolleri",show_volume_level:"Ses seviyesini göster",use_media_artwork:"Medya resimlerini kullan",use_media_info:"Medya bilgilerini kullan",volume_controls:"Ses seviyesi kontrolleri"},selector:{media_controls:{options:{next:"Sonraki parça",on_off:"Aç/Kapat",play_pause_stop:"Oynat/duraklat/durdur",previous:"Önceki parça",repeat:"Tekrarlama modu",shuffle:"Karışık çal"}},volume_controls:{options:{volume_buttons:"Ses butonları",volume_mute:"Sessize al",volume_set:"Ses seviyesi"}}}},number:{data:{display_mode:"Görüntüleme Modu"},selector:{display_mode:{options:{buttons:"Butonlar",default:"Varsayılan (kayan)",slider:"Kayan"}}}},template:{data:{badge_color:"Rozet rengi",badge_icon:"Rozet simgesi",content:"İçerik",content_layout:"İçerik düzeni",features_position:"Özellikler pozisyonu",icon_double_tap_action:"Simge çift dokunma davranışı",icon_hold_action:"Simge tutma davranışı",icon_tap_action:"Simgeye dokunma davranışı",multiline_secondary:"İkinci bilgi çok satır olsun?",primary:"Birinci bilgi",secondary:"İkinci bilgi"},selector:{content_layout:{options:{horizontal:"Yatay",vertical:"Dikey"}},features_position:{options:{bottom:"Alt",inline:"Satır içi"},options_description:{bottom:"Tüm özellikleri yığılmış olarak görüntüler",inline:"Özellikleri, adın yanından başlayarak iki sütun halinde gösterir"}}}},title:{data:{subtitle:"Altbaşlık",subtitle_tap_action:"Dokunma eylemi alt başlığı",title:"Başlık",title_tap_action:"Dokunma eylemi başlığı"}},update:{data:{show_buttons_control:"Düğme kontrolü?"}},vacuum:{data:{commands:"Komutlar"},selector:{commands:{options:{clean_spot:"Noktayı temizle",locate:"Yeri tespit et",on_off:"Aç/Kapat",return_home:"Eve dön",start_pause:"Başlat/duraklat",stop:"Durdur"}}}},weather:{data:{show_conditions:"Hava koşulu?",show_temperature:"Sıcaklık?"}}},chip:{"chip-picker":{add:"Chip ekle",chips:"Chipler",clear:"Temizle",edit:"Düzenle",select:"Chip seç",types:{action:"Eylem","alarm-control-panel":"Alarm",back:"Geri",conditional:"Koşullu",entity:"Varlık",light:"Işık",menu:"Menü",spacer:"Boşluk",template:"Şablon",weather:"Hava Durumu"}},conditional:{chip:"Chip"},sub_element_editor:{title:"Chip düzenleyici"}}}}}),Fl=/* @__PURE__ */$t({card:()=>ys,default:()=>ws,editor:()=>bs}),Kl=kt(()=>{ws={card:ys={not_found:"Сутність не знайдено"},editor:bs={badge:{template:{data:{content:"Вміст"}}},card:{"alarm-control-panel":{data:{states:"Доступні стани"},selector:{states:{options:{armed_away:"Охорона (не вдома)",armed_custom_bypass:"Охорона з винятками",armed_home:"Охорона (вдома)",armed_night:"Охорона (ніч)",armed_vacation:"Охорона (відпустка)"}}}},chips:{data:{alignment:"Вирівнювання"}},climate:{data:{hvac_modes:"Режими",show_temperature_control:"Керування температурою?"},selector:{hvac_modes:{options:{cool:"Охолодження",dry:"Осушення",fan_only:"Тільки вентилятор",heat:"Обігрів",heat_cool:"Обігрів/Охолодження",off:"Вимкнено"}}}},cover:{data:{show_buttons_control:"Кнопки керування?",show_position_control:"Керування позицією?",show_tilt_position_control:"Керування нахилом?"}},fan:{data:{show_oscillate_control:"Керування повротом?",show_percentage_control:"Керування швидкістю?"}},generic:{data:{collapsible_controls:"Приховувати елементи керування коли вимкнено?",content_info:"Вміст",fill_container:"Заповнити контейнер",icon_animation:"Анімувати іконку при активації?",icon_color:"Колір іконки",icon_type:"Тип іконки",layout:"Розташування",primary_info:"Головна інформація",secondary_info:"Додаткова інформація",use_entity_picture:"Використовувати зображення сутності?"},selector:{alignment:{options:{center:"По центру",default:"Вирівнювання за замовчуванням",end:"В кінці",justify:"Вирівняти",start:"На початку"}},icon_type:{options:{default:"За замовчуванням","entity-picture":"Зображення сутності",icon:"Іконка",none:"Нічого"}},info:{options:{default:"Інформація за замовчуванням","last-changed":"Востаннє змінено","last-updated":"Востаннє оновлено",name:"Назва",none:"Нічого",state:"Стан"}},layout:{options:{default:"Розташування за замовчуванням",horizontal:"Горизонтальне розташування",vertical:"Вертикальне розташування"}}}},humidifier:{data:{show_target_humidity_control:"Керування вологістю?"}},"legacy-template":{data:{badge_color:"Колір значка",badge_icon:"Іконка значка",multiline_secondary:"Багаторядкова додаткова інформація?",primary:"Головна інформація",secondary:"Додаткова інформація"}},light:{data:{show_brightness_control:"Контроль яскравості?",show_color_control:"Керування кольором світла?",show_color_temp_control:"Керування температурою світла?",use_light_color:"Використовувати колір світла"}},lock:{lock:"Зачинити",open:"Відкрити",unlock:"Відчинити"},"media-player":{data:{media_controls:"Керування медіа",show_volume_level:"Показати рівень гучності",use_media_artwork:"Використовувати зображення медіа",use_media_info:"Використовувати інформацію медіа",volume_controls:"Елементи керування гучністю"},selector:{media_controls:{options:{next:"Наступний трек",on_off:"Увімкнути/Вимкнути",play_pause_stop:"Відтворити/пауза/стоп",previous:"Попередній трек",repeat:"Режим повторення",shuffle:"Перемішати"}},volume_controls:{options:{volume_buttons:"Кнопки гучності",volume_mute:"Вимк. звук",volume_set:"Рівень гучності"}}}},number:{data:{display_mode:"Відображати режим"},selector:{display_mode:{options:{buttons:"Кнопки",default:"За замовчуванням (повзунок)",slider:"Повзунок"}}}},template:{data:{badge_color:"Колір значка",badge_icon:"Іконка значка",content:"Вміст",content_layout:"Макет вмісту",features_position:"Позиція функцій",icon_double_tap_action:"Поведінка при подвійному натисканні на значок",icon_hold_action:"Поведінка при утримуванні значка",icon_tap_action:"Поведінка при натисканні на значок",multiline_secondary:"Багаторядкова додаткова інформація?",primary:"Головна інформація",secondary:"Додаткова інформація"},selector:{content_layout:{options:{horizontal:"Горизонтально",vertical:"Вертикально"}},features_position:{options:{bottom:"Знизу",inline:"В лінію"},options_description:{bottom:"Відображає всі функції, складені в стовпчик",inline:"Відображає особливості у двох стовпцях, починаючи з назви"}}}},title:{data:{subtitle:"Підзаголовок",subtitle_tap_action:"Дія при дотику до підзаголовку",title:"Заголовок",title_tap_action:"Дія при дотику до заголовку"}},update:{data:{show_buttons_control:"Кнопки керування?"}},vacuum:{data:{commands:"Команди"},selector:{commands:{options:{clean_spot:"Очищення зони",locate:"Знайти",on_off:"Увімкнути/Вимкнути",return_home:"Повернутись на док-станцію",start_pause:"Старт/пауза",stop:"Зупинити"}}}},weather:{data:{show_conditions:"Умови?",show_temperature:"Температура?"}}},chip:{"chip-picker":{add:"Додати міні-картку",chips:"Міні-картки",clear:"Очистити",edit:"Редагувати",select:"Обрати міні-картку",types:{action:"Дія","alarm-control-panel":"Сигналізація",back:"Назад",conditional:"Умовна",entity:"Сутність",light:"Світло",menu:"Меню",spacer:"Порожнє місце",template:"Вручну",weather:"Погода"}},conditional:{chip:"Міні-картка"},sub_element_editor:{title:"Редактор міні-карток"}}}}}),Gl=/* @__PURE__ */$t({card:()=>ks,default:()=>Es,editor:()=>Cs,migration:()=>$s}),ql=kt(()=>{Es={card:ks={not_found:"Không tìm thấy thực thể"},editor:Cs={badge:{template:{data:{content:"Nội dung",label:"Nhãn"},data_description:{area:"Dùng trong bản mẫu",entity:"Dùng trong bản mẫu và tương tác"}}},card:{"alarm-control-panel":{data:{states:"Các trạng thái khả dụng"},selector:{states:{options:{armed_away:"Bảo vệ đi vắng",armed_custom_bypass:"Bỏ qua tùy chỉnh",armed_home:"Bảo vệ ở nhà",armed_night:"Bảo vệ ban đêm",armed_vacation:"Bật báo động vắng nhà lâu ngày"}}}},chips:{data:{alignment:"Căn chỉnh"}},climate:{data:{hvac_modes:"Chế độ điều hòa",show_temperature_control:"Điều khiển nhiệt độ?"},selector:{hvac_modes:{options:{auto:"Tự động",cool:"Mát",dry:"Khô",fan_only:"Chỉ quạt",heat:"Ấm",heat_cool:"Ấm/Mát",off:"Tắt"}}}},cover:{data:{show_buttons_control:"Điều khiển nút bấm?",show_position_control:"Điều khiển vị trí?",show_tilt_position_control:"Điều khiển độ nghiêng?"}},empty:{no_config_options:"Thẻ này không có tùy chọn cấu hình."},fan:{data:{show_direction_control:"Điều khiển hướng?",show_oscillate_control:"Điều khiển xoay?",show_percentage_control:"Điều khiển phần trăm?"}},generic:{data:{area:"Khu vực",collapsible_controls:"Thu nhỏ điều kiển khi tắt",color:"Màu",content_info:"Nội dung",fill_container:"Làm đầy ô chứa",icon_animation:"Biểu tượng chuyển động khi kích hoạt?",icon_color:"Màu biểu tượng",icon_type:"Kiểu biểu tượng",layout:"Bố cục",picture:"Hình ảnh",primary_info:"Thông tin chính",secondary_info:"Thông tin phụ",use_entity_picture:"Dùng ảnh của thực thể?"},data_description:{picture:"Nếu đặt, nó sẽ thay cho biểu tượng."},sections:{badge:{name:"Huy hiệu"},content:{name:"Nội dung"},context:{name:"Ngữ cảnh"},features:{name:"Tính năng"},interactions:{name:"Tương tác"},layout:{name:"Bố cục"}},selector:{alignment:{options:{center:"Căn giữa",default:"Căn chỉnh mặc định",end:"Căn cuối",justify:"Căn hai bên",start:"Căn đầu"}},icon_type:{options:{default:"Kiểu mặc định","entity-picture":"Ảnh thực thể",icon:"Biểu tượng",none:"Không có"}},info:{options:{default:"Thông tin mặc định","last-changed":"Lần thay đổi cuối","last-updated":"Lần cập nhật cuối",name:"Tên",none:"Không có",state:"Trạng thái"}},layout:{options:{default:"Bố cục mặc định",horizontal:"Bố cục ngang",vertical:"Bố cục dọc"}}}},humidifier:{data:{show_target_humidity_control:"Điều khiển độ ẩm?"}},"legacy-template":{data:{badge_color:"Màu huy hiệu",badge_icon:"Biểu tượng huy hiệu",multiline_secondary:"Cho phép nhiều dòng thông tin phụ",primary:"Thông tin chính",secondary:"Thông tin phụ"},data_description:{entity:"Dùng trong bản mẫu và tương tác"}},light:{data:{show_brightness_control:"Điều khiển độ sáng?",show_color_control:"Điều khiển màu sắc?",show_color_temp_control:"Điều khiển nhiệt độ màu?",use_light_color:"Dùng màu đèn"}},lock:{lock:"Khóa",open:"Mở",unlock:"Mở khóa"},"media-player":{data:{media_controls:"Điều khiển đa phương tiện",show_volume_level:"Hiện mức âm lượng",use_media_artwork:"Dùng ảnh đa phương tiện",use_media_info:"Dùng thông tin đa phương tiện",volume_controls:"Điều khiển âm lượng"},selector:{media_controls:{options:{next:"Bài tiếp theo",on_off:"Bật/tắt",play_pause_stop:"Phát/tạm dừng/dừng",previous:"Bài trước",repeat:"Chế độ lặp lại",shuffle:"Xáo trộn"}},volume_controls:{options:{volume_buttons:"Nút âm lượng",volume_mute:"Im lặng",volume_set:"Mức âm lượng"}}}},number:{data:{display_mode:"Chế độ hiển thị"},selector:{display_mode:{options:{buttons:"Nút",default:"Mặc định (thanh trượt)",slider:"Thanh trượt"}}}},template:{data:{area:"Khu vực",badge_color:"Màu huy hiệu",badge_icon:"Biểu tượng huy hiệu",badge_text:"Chữ trong huy hiệu",content:"Nội dung",content_layout:"Bố cục nội dung",features_position:"Vị trí tính năng",icon_double_tap_action:"Hành vi nhấn đúp biểu tượng",icon_hold_action:"Hành vi giữ biểu tượng",icon_tap_action:"Hành vi nhấn vào biểu tượng",multiline_secondary:"Cho phép nhiều dòng thông tin phụ",primary:"Thông tin chính",secondary:"Thông tin phụ"},data_description:{area:"Dùng trong bản mẫu và tính năng",badge_text:"Nếu đặt, nó sẽ thay thế biểu tượng.",entity:"Dùng trong bản mẫu, tương tác và tính năng",multiline_secondary:"Thẻ có thể được kéo cao lên để vừa với văn bản và không phải lúc nào cũng vừa vặn với hệ thống lưới."},selector:{content_layout:{options:{horizontal:"Ngang",vertical:"Dọc"}},features_position:{options:{bottom:"Đáy",inline:"Xen dòng"},options_description:{bottom:"Hiển thị tất cả các tính năng được xếp chồng",inline:"Hiển thị các tính năng theo hai cột, bắt đầu bên cạnh tên"}}}},title:{data:{subtitle:"Phụ đề",subtitle_tap_action:"Hành động khi nhấp phụ đề",title:"Tiêu đề",title_tap_action:"Hành động khi nhấp tiêu đề"}},update:{data:{show_buttons_control:"Điều khiển nút bấm?"}},vacuum:{data:{commands:"Mệnh lệnh"},selector:{commands:{options:{clean_spot:"Làm sạch một vùng nhỏ",locate:"Định vị",on_off:"Bật/tắt",return_home:"Trở về nhà",start_pause:"Bắt đầu/tạm dừng",stop:"Dừng"}}}},weather:{data:{show_conditions:"Điều kiện?",show_temperature:"Nhiệt độ?"}}},chip:{"chip-picker":{add:"Thêm phỉnh",chips:"Phỉnh",clear:"Tẩy trống",edit:"Chỉnh sửa",select:"Chọn phỉnh",types:{action:"Hành động","alarm-control-panel":"Báo động",back:"Quay về",conditional:"Điều kiện",entity:"Thực thể",light:"Đèn",menu:"Trình đơn",quickbar:"Thanh nhanh",spacer:"Ngăn cách",template:"Mẫu",weather:"Thời tiết"}},conditional:{chip:"Phỉnh"},sub_element_editor:{title:"Trình soạn phỉnh"}}},migration:$s={description:"Cấu hình thẻ của bạn đã được nhập thành phiên bản mới. Bạn có thể tìm thêm thông tin về thay đổi tại {link}.",ok:"Ok",post:"bài trên GitHub",revert:"Đảo ngược",title:"Thẻ đã cập nhật"}}}),Yl=/* @__PURE__ */$t({card:()=>xs,default:()=>Ts,editor:()=>As,migration:()=>Ss}),Wl=kt(()=>{Ts={card:xs={not_found:"未找到实体"},editor:As={badge:{template:{data:{content:"内容",label:"标签"},data_description:{area:"适用于模板",entity:"适用于模板与交互"}}},card:{"alarm-control-panel":{data:{states:"可用状态"},selector:{states:{options:{armed_away:"离家警戒",armed_custom_bypass:"自定义旁路",armed_home:"在家警戒",armed_night:"夜间警戒",armed_vacation:"度假警戒"}}}},chips:{data:{alignment:"对齐"}},climate:{data:{hvac_modes:"空调模式",show_temperature_control:"温度控制?"},selector:{hvac_modes:{options:{auto:"自动",cool:"制冷",dry:"除湿",fan_only:"仅送风",heat:"制热",heat_cool:"制热/制冷",off:"关闭"}}}},cover:{data:{show_buttons_control:"按钮控制?",show_position_control:"位置控制?",show_tilt_position_control:"角度控制?"}},empty:{no_config_options:"这个卡片没有可配置的选项。"},fan:{data:{show_direction_control:"方向控制？",show_oscillate_control:"摆动控制?",show_percentage_control:"百分比控制?"}},generic:{data:{area:"区域",collapsible_controls:"关闭时隐藏控制器",color:"颜色",content_info:"内容",fill_container:"填满容器",icon_animation:"激活时使用动态图标?",icon_color:"图标颜色",icon_type:"图标类型",layout:"布局",picture:"图片",primary_info:"首要信息",secondary_info:"次要信息",use_entity_picture:"使用实体图片?"},data_description:{picture:"若已设置，将覆盖当前图标。"},sections:{badge:{name:"角标"},content:{name:"内容"},context:{name:"关联信息"},features:{name:"功能"},interactions:{name:"交互"},layout:{name:"布局"}},selector:{alignment:{options:{center:"居中对齐",default:"默认",end:"右对齐",justify:"两端对齐",start:"左对齐"}},icon_type:{options:{default:"默认类型","entity-picture":"实体图片",icon:"图标",none:"无"}},info:{options:{default:"默认信息","last-changed":"变更时间","last-updated":"更新时间",name:"名称",none:"无",state:"状态"}},layout:{options:{default:"默认布局",horizontal:"水平布局",vertical:"垂直布局"}}}},humidifier:{data:{show_target_humidity_control:"湿度控制?"}},"legacy-template":{data:{badge_color:"徽标颜色",badge_icon:"徽标图标",multiline_secondary:"支持多行次要信息",primary:"首要信息",secondary:"次要信息"},data_description:{entity:"适用于模板与交互"}},light:{data:{show_brightness_control:"亮度控制?",show_color_control:"颜色控制?",show_color_temp_control:"色温控制?",use_light_color:"使用灯光颜色"}},lock:{lock:"锁定",open:"打开",unlock:"解锁"},"media-player":{data:{media_controls:"媒体控制",show_volume_level:"显示音量大小",use_media_artwork:"使用媒体插图",use_media_info:"使用媒体信息",volume_controls:"音量控制"},selector:{media_controls:{options:{next:"下一曲",on_off:"开启/关闭",play_pause_stop:"播放/暂停/停止",previous:"上一曲",repeat:"循环模式",shuffle:"随机"}},volume_controls:{options:{volume_buttons:"音量按钮",volume_mute:"静音",volume_set:"音量等级"}}}},number:{data:{display_mode:"显示模式"},selector:{display_mode:{options:{buttons:"按钮",default:"默认 (滑块)",slider:"滑块"}}}},template:{data:{area:"区域",badge_color:"徽标颜色",badge_icon:"徽标图标",badge_text:"徽章文字",content:"内容",content_layout:"内容布局",features_position:"功能位置",icon_double_tap_action:"图标双击行为",icon_hold_action:"图标按住行为",icon_tap_action:"图标点击行为",multiline_secondary:"支持多行次要信息",primary:"首要信息",secondary:"次要信息"},data_description:{area:"用于模板和功能中",badge_text:"如果设置了，它将替换图标。",entity:"适用于模板与功能模块",multiline_secondary:"为适应文本内容，卡片可能会变高，因此可能无法始终与网格系统保持对齐。"},selector:{content_layout:{options:{horizontal:"水平",vertical:"垂直"}},features_position:{options:{bottom:"底部",inline:"内联"},options_description:{bottom:"堆叠显示所有功能",inline:"以两列形式显示功能，从名称旁边开始"}}}},title:{data:{alignment:"路线排列",subtitle:"子标题",subtitle_tap_action:"子标题点击动作",title:"标题",title_tap_action:"标题点击动作"}},update:{data:{show_buttons_control:"控制按钮?"}},vacuum:{data:{commands:"命令"},selector:{commands:{options:{clean_spot:"清理污渍",locate:"定位",on_off:"开/关",return_home:"返回基站",start_pause:"启动/暂停",stop:"停止"}}}},weather:{data:{show_conditions:"条件?",show_temperature:"温度?"}}},chip:{"chip-picker":{add:"添加 chip",chips:"小卡片",clear:"清除",edit:"编辑",select:"选择 chip",types:{action:"动作","alarm-control-panel":"警戒控制台",back:"返回",conditional:"条件显示",entity:"实体",light:"灯光",menu:"菜单",quickbar:"快捷栏",spacer:"占位符",template:"模板",weather:"天气"}},conditional:{chip:"小卡片"},sub_element_editor:{title:"Chip 编辑"}}},migration:Ss={description:"您的卡片配置已迁移至新版本。如需了解详细变更，请查看 {link}。",ok:"完成",post:"GitHub 帖子",revert:"还原",title:"卡片已更新"}}}),Xl=/* @__PURE__ */$t({card:()=>zs,default:()=>Is,editor:()=>Ms}),Zl=kt(()=>{Is={card:zs={not_found:"未找到實體"},editor:Ms={badge:{template:{data:{content:"內容",label:"標籤"}}},card:{"alarm-control-panel":{data:{states:"可用狀態"},selector:{states:{options:{armed_away:"離家警戒",armed_custom_bypass:"警戒模式狀態",armed_home:"在家警戒",armed_night:"夜間警戒",armed_vacation:"度假警戒"}}}},chips:{data:{alignment:"對齊"}},climate:{data:{hvac_modes:"空調模式",show_temperature_control:"溫度控制?"},selector:{hvac_modes:{options:{auto:"自動",cool:"冷氣",dry:"除濕",fan_only:"僅送風",heat:"暖氣",heat_cool:"暖氣/冷氣",off:"關閉"}}}},cover:{data:{show_buttons_control:"按鈕控制?",show_position_control:"位置控制?",show_tilt_position_control:"角度控制?"}},fan:{data:{show_oscillate_control:"擺頭控制?",show_percentage_control:"百分比控制?"}},generic:{data:{collapsible_controls:"關閉時隱藏控制項",color:"顏色",content_info:"內容",fill_container:"填滿容器",icon_animation:"啟動時使用動態圖示?",icon_color:"圖示顏色",icon_type:"圖示樣式",layout:"佈局",primary_info:"主要訊息",secondary_info:"次要訊息",use_entity_picture:"使用實體圖片?"},selector:{alignment:{options:{center:"居中對齊",default:"預設對齊",end:"居右對齊",justify:"兩端對齊",start:"居左對齊"}},icon_type:{options:{default:"預設樣式","entity-picture":"實體圖片",icon:"圖示",none:"無"}},info:{options:{default:"預設訊息","last-changed":"最近變動時間","last-updated":"最近更新時間",name:"名稱",none:"無",state:"狀態"}},layout:{options:{default:"預設佈局",horizontal:"水平佈局",vertical:"垂直佈局"}}}},humidifier:{data:{show_target_humidity_control:"溼度控制?"}},"legacy-template":{data:{badge_color:"角標顏色",badge_icon:"角標圖示",multiline_secondary:"多行次要訊息?",primary:"主要訊息",secondary:"次要訊息"}},light:{data:{show_brightness_control:"亮度控制?",show_color_control:"色彩控制?",show_color_temp_control:"色溫控制?",use_light_color:"使用燈光顏色"}},lock:{lock:"上鎖",open:"打開",unlock:"解鎖"},"media-player":{data:{media_controls:"媒體控制",show_volume_level:"顯示音量大小",use_media_artwork:"使用媒體插圖",use_media_info:"使用媒體資訊",volume_controls:"音量控制"},selector:{media_controls:{options:{next:"下一首",on_off:"開啟、關閉",play_pause_stop:"播放、暫停、停止",previous:"上一首",repeat:"重複播放",shuffle:"隨機播放"}},volume_controls:{options:{volume_buttons:"音量按鈕",volume_mute:"靜音",volume_set:"音量等級"}}}},number:{data:{display_mode:"顯示模式"},selector:{display_mode:{options:{buttons:"按鈕",default:"預設 (滑桿)",slider:"滑桿"}}}},template:{data:{badge_color:"角標顏色",badge_icon:"角標圖示",content:"內容",content_layout:"內容佈局",features_position:"特色位置",icon_double_tap_action:"雙擊圖示作用",icon_hold_action:"按住圖示作用",icon_tap_action:"點擊圖示作用",multiline_secondary:"多行次要訊息?",primary:"主要訊息",secondary:"次要訊息"},selector:{content_layout:{options:{horizontal:"水平",vertical:"垂直"}},features_position:{options:{bottom:"底部",inline:"對齊"},options_description:{bottom:"顯示所有堆疊功能",inline:"以兩欄方式顯示功能，從名稱旁邊開始排列"}}}},title:{data:{subtitle:"副標題",subtitle_tap_action:"副標題點擊動作",title:"標題",title_tap_action:"標題點擊動作"}},update:{data:{show_buttons_control:"按鈕控制?"}},vacuum:{data:{commands:"指令"},selector:{commands:{options:{clean_spot:"局部清掃",locate:"尋找",on_off:"開啟、關閉",return_home:"回充",start_pause:"開始/暫停",stop:"停止清掃"}}}},weather:{data:{show_conditions:"狀況?",show_temperature:"溫度?"}}},chip:{"chip-picker":{add:"新增小卡片",chips:"小卡片",clear:"清除",edit:"編輯",select:"選擇小卡片",types:{action:"動作","alarm-control-panel":"警報器控制",back:"返回",conditional:"條件",entity:"實體",light:"燈光",menu:"選單",spacer:"佔位符",template:"模板",weather:"天氣"}},conditional:{chip:"小卡片"},sub_element_editor:{title:"小卡片編輯器"}}}}});function Jl(t=document.documentElement.lang){const e=js[`./translations/${t}.json`];if(!e||t in Ns)return;let o=Os.get(t);return o||(o=e().then(e=>{Ns[t]=e},e=>{Ns[t]={},console.error(`Failed to load "${t}" translations`,e)}),Os.set(t,o)),o}function Ql(t,e){try{return t.split(".").reduce((t,e)=>t[e],Ns[e])}catch(G){return}}function tc(t,e){for(const o of new Set([e,Ps]))for(const e of t){const t=Ql(e,o);if(t&&"string"==typeof t)return t}}var ec=kt(()=>{Hs(),Rs(),Ps="en",js=/* @__PURE__ */Object.assign({"./translations/ar.json":()=>Promise.resolve().then(()=>(Vs(),Us)).then(t=>t.default),"./translations/bg.json":()=>Promise.resolve().then(()=>(Ks(),Fs)).then(t=>t.default),"./translations/ca.json":()=>Promise.resolve().then(()=>(qs(),Gs)).then(t=>t.default),"./translations/cs.json":()=>Promise.resolve().then(()=>(Ws(),Ys)).then(t=>t.default),"./translations/da.json":()=>Promise.resolve().then(()=>(Zs(),Xs)).then(t=>t.default),"./translations/de.json":()=>Promise.resolve().then(()=>(Qs(),Js)).then(t=>t.default),"./translations/el.json":()=>Promise.resolve().then(()=>(el(),tl)).then(t=>t.default),"./translations/es.json":()=>Promise.resolve().then(()=>(nl(),ol)).then(t=>t.default),"./translations/fi.json":()=>Promise.resolve().then(()=>(al(),il)).then(t=>t.default),"./translations/fr.json":()=>Promise.resolve().then(()=>(sl(),rl)).then(t=>t.default),"./translations/he.json":()=>Promise.resolve().then(()=>(cl(),ll)).then(t=>t.default),"./translations/hu.json":()=>Promise.resolve().then(()=>(dl(),ul)).then(t=>t.default),"./translations/id.json":()=>Promise.resolve().then(()=>(pl(),hl)).then(t=>t.default),"./translations/it.json":()=>Promise.resolve().then(()=>(fl(),ml)).then(t=>t.default),"./translations/ko-KR.json":()=>Promise.resolve().then(()=>(gl(),_l)).then(t=>t.default),"./translations/nb.json":()=>Promise.resolve().then(()=>(yl(),vl)).then(t=>t.default),"./translations/nl.json":()=>Promise.resolve().then(()=>(wl(),bl)).then(t=>t.default),"./translations/pl.json":()=>Promise.resolve().then(()=>(Cl(),kl)).then(t=>t.default),"./translations/pt-BR.json":()=>Promise.resolve().then(()=>(El(),$l)).then(t=>t.default),"./translations/pt-PT.json":()=>Promise.resolve().then(()=>(Al(),xl)).then(t=>t.default),"./translations/ro.json":()=>Promise.resolve().then(()=>(Tl(),Sl)).then(t=>t.default),"./translations/ru.json":()=>Promise.resolve().then(()=>(Ml(),zl)).then(t=>t.default),"./translations/sk.json":()=>Promise.resolve().then(()=>(Pl(),Il)).then(t=>t.default),"./translations/sl.json":()=>Promise.resolve().then(()=>(Nl(),jl)).then(t=>t.default),"./translations/sr-Latn.json":()=>Promise.resolve().then(()=>(Bl(),Ol)).then(t=>t.default),"./translations/sr.json":()=>Promise.resolve().then(()=>(Hl(),Dl)).then(t=>t.default),"./translations/sv.json":()=>Promise.resolve().then(()=>(Rl(),Ll)).then(t=>t.default),"./translations/tr.json":()=>Promise.resolve().then(()=>(Vl(),Ul)).then(t=>t.default),"./translations/uk.json":()=>Promise.resolve().then(()=>(Kl(),Fl)).then(t=>t.default),"./translations/vi.json":()=>Promise.resolve().then(()=>(ql(),Gl)).then(t=>t.default),"./translations/zh-Hans.json":()=>Promise.resolve().then(()=>(Wl(),Yl)).then(t=>t.default),"./translations/zh-Hant.json":()=>Promise.resolve().then(()=>(Zl(),Xl)).then(t=>t.default)}),Ns={en:Ls},Os=/* @__PURE__ */new Map,Bs=t=>(e,o={})=>{const n=tc([e],t);if(!n)return e;try{return new Ma(n,t).format(o)}catch(i){return console.error(`Error formatting message for key "${e}" with lang "${t}":`,i),n}},Ds=class{constructor(t){this._host=t,this.language=Ps,this.localize=Bs(Ps),t.addController(this)}hostUpdate(){var t;const e=null===(t=this._host.hass)||void 0===t?void 0:t.language;if(!e||e===this._hassLanguage)return;this._hassLanguage=e;const o=Jl(e);o?o.then(()=>{this._hassLanguage===e&&(this._setLanguage(e),this._host.requestUpdate())}):this._setLanguage(e)}_setLanguage(t){this.language=t,this.localize=Bs(t)}}});function oc(t,e,o,n){var i,a=arguments.length,r=a<3?e:null===n?n=Object.getOwnPropertyDescriptor(e,o):n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(t,e,o,n);else for(var s=t.length-1;s>=0;s--)(i=t[s])&&(r=(a<3?i(r):a>3?i(e,o,r):i(e,o))||r);return a>3&&r&&Object.defineProperty(e,o,r),r}var nc,ic=kt(()=>{}),ac=kt(()=>{Vt(),ic(),nc=class extends Nt{constructor(...t){super(...t),this.icon=""}render(){return J`
      <div class="badge">
        <ha-icon .icon=${this.icon}></ha-icon>
      </div>
    `}static get styles(){return l`
      :host {
        --main-color: rgb(var(--rgb-grey));
        --icon-color: rgb(var(--rgb-white));
      }
      .badge {
        display: flex;
        align-items: center;
        justify-content: center;
        line-height: 0;
        width: var(--badge-size);
        height: var(--badge-size);
        font-size: var(--badge-size);
        border-radius: var(--badge-border-radius);
        background-color: var(--main-color);
        transition: background-color 280ms ease-in-out;
      }
      .badge ha-icon {
        --mdc-icon-size: var(--badge-icon-size);
        color: var(--icon-color);
      }
    `}},oc([Kt()],nc.prototype,"icon",void 0),nc=oc([Bt("mushroom-badge-icon")],nc)});ec(),ac(),Vt(),Oe(),ic();var rc=class extends Nt{constructor(...t){super(...t),this.title="",this.disabled=!1}render(){return J`
      <button
        type="button"
        class="button"
        .title=${this.title}
        .disabled=${this.disabled}
      >
        <slot> </slot>
      </button>
    `}static get styles(){return l`
      :host {
        --icon-color: var(--primary-text-color);
        --icon-color-disabled: rgb(var(--rgb-disabled));
        --bg-color: rgba(var(--rgb-primary-text-color), 0.05);
        --bg-color-disabled: rgba(var(--rgb-disabled), 0.2);
        height: var(--control-height);
        width: calc(var(--control-height) * var(--control-button-ratio));
        flex: none;
      }
      .button {
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        height: 100%;
        border-radius: var(--control-border-radius);
        border: none;
        background-color: var(--bg-color);
        transition: background-color 280ms ease-in-out;
        font-size: var(--control-height);
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        line-height: 0;
      }
      .button:disabled {
        cursor: not-allowed;
        background-color: var(--bg-color-disabled);
      }
      .button ::slotted(*) {
        --mdc-icon-size: var(--control-icon-size);
        color: var(--icon-color);
        pointer-events: none;
      }
      .button:disabled ::slotted(*) {
        color: var(--icon-color-disabled);
      }
    `}};oc([Kt()],rc.prototype,"title",void 0),oc([Kt({type:Boolean})],rc.prototype,"disabled",void 0),rc=oc([Bt("mushroom-button")],rc),Vt(),Oe(),ic();var sc,lc=class extends Nt{constructor(...t){super(...t),this.fill=!1,this.rtl=!1}render(){return J`
      <div
        class=${he({container:!0,fill:this.fill})}
      >
        <slot></slot>
      </div>
    `}static get styles(){return l`
      :host {
        display: flex;
        flex-direction: row;
        width: 100%;
      }
      .container {
        width: 100%;
        display: flex;
        flex-direction: row;
        justify-content: flex-end;
      }
      .container ::slotted(*:not(:last-child)) {
        margin-right: var(--spacing);
      }
      :host([rtl]) .container ::slotted(*:not(:last-child)) {
        margin-right: initial;
        margin-left: var(--spacing);
      }
      .container > ::slotted(mushroom-button) {
        width: 0;
        flex-grow: 0;
        flex-shrink: 1;
        flex-basis: calc(var(--control-height) * var(--control-button-ratio));
      }
      .container > ::slotted(mushroom-input-number) {
        width: 0;
        flex-grow: 0;
        flex-shrink: 1;
        flex-basis: calc(
          var(--control-height) * var(--control-button-ratio) * 3
        );
      }
      .container.fill > ::slotted(mushroom-button),
      .container.fill > ::slotted(mushroom-input-number) {
        flex-grow: 1;
      }
    `}};oc([Kt()],lc.prototype,"fill",void 0),oc([Kt()],lc.prototype,"rtl",void 0),lc=oc([Bt("mushroom-button-group")],lc);var cc,uc,dc,hc,pc,mc,fc,_c=kt(()=>{Vt(),Oe(),He(),ic(),sc=class extends Nt{render(){var t,e,o,n,i,a;return J`
      <div
        class=${he({container:!0,horizontal:"horizontal"===(null===(t=this.appearance)||void 0===t?void 0:t.layout),"no-info":"none"===(null===(e=this.appearance)||void 0===e?void 0:e.primary_info)&&"none"===(null===(o=this.appearance)||void 0===o?void 0:o.secondary_info),"no-content":"none"===(null===(n=this.appearance)||void 0===n?void 0:n.primary_info)&&"none"===(null===(i=this.appearance)||void 0===i?void 0:i.secondary_info)&&"none"===(null===(a=this.appearance)||void 0===a?void 0:a.icon_type)})}
      >
        <slot></slot>
      </div>
    `}static get styles(){return l`
      :host {
        flex: 1;
        display: flex;
        flex-direction: column;
        margin: calc(-1 * var(--ha-card-border-width, 1px));
      }
      .container {
        display: flex;
        flex-direction: column;
        flex-shrink: 0;
        flex-grow: 0;
        box-sizing: border-box;
        justify-content: space-between;
        height: 100%;
      }
      .container.horizontal {
        flex-direction: row;
      }
      .container.horizontal > ::slotted(*) {
        flex: 1;
        min-width: 0;
      }
      .container.horizontal > ::slotted(*.actions) {
        padding-top: 0 !important;
        padding-bottom: 0 !important;
        padding-left: 0 !important;
        --control-spacing: var(--spacing);
        --control-height: var(--icon-size);
      }
      .container > ::slotted(mushroom-state-item) {
        flex: 1;
      }
      .container.horizontal.no-info > ::slotted(mushroom-state-item) {
        flex: none;
      }
      .container.no-content > ::slotted(mushroom-state-item) {
        display: none;
      }
      .container.no-content > ::slotted(.actions) {
        --control-spacing: var(--spacing);
        --control-height: var(--icon-size);
        padding: var(--control-spacing) !important;
      }
    `}},oc([Kt()],sc.prototype,"appearance",void 0),sc=oc([Bt("mushroom-card")],sc)}),gc=kt(()=>{Vt(),uc={pulse:l`
    ${s((cc={pulse:"@keyframes pulse {\n        0% {\n            opacity: 1;\n        }\n        50% {\n            opacity: 0;\n        }\n        100% {\n            opacity: 1;\n        }\n    }",spin:"@keyframes spin {\n        from {\n            transform: rotate(0deg);\n        }\n        to {\n            transform: rotate(360deg);\n        }\n    }",cleaning:"@keyframes cleaning {\n        0% {\n            transform: rotate(0) translate(0);\n        }\n        5% {\n            transform: rotate(0) translate(0, -3px);\n        }\n        10% {\n            transform: rotate(0) translate(0, 1px);\n        }\n        15% {\n            transform: rotate(0) translate(0);\n        }\n\n        20% {\n            transform: rotate(30deg) translate(0);\n        }\n        25% {\n            transform: rotate(30deg) translate(0, -3px);\n        }\n        30% {\n            transform: rotate(30deg) translate(0, 1px);\n        }\n        35% {\n            transform: rotate(30deg) translate(0);\n        }\n        40% {\n            transform: rotate(0) translate(0);\n        }\n\n        45% {\n            transform: rotate(-30deg) translate(0);\n        }\n        50% {\n            transform: rotate(-30deg) translate(0, -3px);\n        }\n        55% {\n            transform: rotate(-30deg) translate(0, 1px);\n        }\n        60% {\n            transform: rotate(-30deg) translate(0);\n        }\n        70% {\n            transform: rotate(0deg) translate(0);\n        }\n        100% {\n            transform: rotate(0deg);\n        }\n    }",returning:"@keyframes returning {\n        0% {\n            transform: rotate(0);\n        }\n        25% {\n            transform: rotate(20deg);\n        }\n        50% {\n            transform: rotate(0);\n        }\n        75% {\n            transform: rotate(-20deg);\n        }\n        100% {\n            transform: rotate(0);\n        }\n    }"}).pulse)}
  `,spin:l`
    ${s(cc.spin)}
  `,cleaning:l`
    ${s(cc.cleaning)}
  `,returning:l`
    ${s(cc.returning)}
  `},dc=l`
  ${s(Object.values(cc).join("\n"))}
`}),vc=kt(()=>{Vt(),Oe(),He(),gc(),ic(),hc=class extends Nt{render(){return J`
      <div
        class=${he({shape:!0,disabled:Boolean(this.disabled)})}
      >
        <slot></slot>
      </div>
    `}static get styles(){return[dc,l`
        :host {
          --icon-color: var(--primary-text-color);
          --icon-color-disabled: rgb(var(--rgb-disabled));
          --shape-color: rgba(var(--rgb-primary-text-color), 0.05);
          --shape-color-disabled: rgba(var(--rgb-disabled), 0.2);
          --shape-animation: none;
          --shape-outline-color: transparent;
          flex: none;
        }
        .shape {
          position: relative;
          width: var(--icon-size);
          height: var(--icon-size);
          font-size: var(--icon-size);
          border-radius: var(--icon-border-radius);
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: var(--shape-color);
          transition-property: background-color, box-shadow;
          transition-duration: 280ms;
          transition-timing-function: ease-out;
          animation: var(--shape-animation);
          box-shadow: 0 0 0 1px var(--shape-outline-color);
        }

        .shape ::slotted(*) {
          display: flex;
          color: var(--icon-color);
          transition: color 280ms ease-in-out;
        }
        ::slotted(ha-icon),
        ::slotted(ha-state-icon) {
          display: flex;
          line-height: 0;
          --mdc-icon-size: var(--icon-symbol-size);
        }
        .shape.disabled {
          background-color: var(--shape-color-disabled);
        }
        .shape.disabled ::slotted(*) {
          color: var(--icon-color-disabled);
        }
      `]}},oc([Kt({type:Boolean})],hc.prototype,"disabled",void 0),hc=oc([Bt("mushroom-shape-icon")],hc)}),yc=kt(()=>{Vt(),Oe(),ic(),pc=class extends Nt{constructor(...t){super(...t),this.multiline_secondary=!1}render(){var t;return J`
      <div class="container">
        <span class="primary">${null!==(t=this.primary)&&void 0!==t?t:""}</span>
        ${this.secondary?J`<span
              class="secondary${this.multiline_secondary?" multiline_secondary":""}"
              >${this.secondary}</span
            >`:et}
      </div>
    `}static get styles(){return l`
      .container {
        min-width: 0;
        flex: 1;
        display: flex;
        flex-direction: column;
      }
      .primary {
        font-weight: var(--card-primary-font-weight);
        font-size: var(--card-primary-font-size);
        line-height: var(--card-primary-line-height);
        color: var(--card-primary-color);
        letter-spacing: var(--card-primary-letter-spacing);
        text-overflow: ellipsis;
        overflow: hidden;
        white-space: nowrap;
      }
      .secondary {
        font-weight: var(--card-secondary-font-weight);
        font-size: var(--card-secondary-font-size);
        line-height: var(--card-secondary-line-height);
        color: var(--card-secondary-color);
        letter-spacing: var(--card-secondary-letter-spacing);
        text-overflow: ellipsis;
        overflow: hidden;
        white-space: nowrap;
      }
      .multiline_secondary {
        white-space: pre-wrap;
      }
    `}},oc([Kt({attribute:!1})],pc.prototype,"primary",void 0),oc([Kt({attribute:!1})],pc.prototype,"secondary",void 0),oc([Kt({type:Boolean})],pc.prototype,"multiline_secondary",void 0),pc=oc([Bt("mushroom-state-info")],pc)}),bc=kt(()=>{Vt(),Oe(),He(),vc(),ic(),mc=class extends Nt{render(){var t,e,o,n;return J`
      <div
        class=${he({container:!0,vertical:"vertical"===(null===(t=this.appearance)||void 0===t?void 0:t.layout)})}
      >
        ${"none"!==(null===(e=this.appearance)||void 0===e?void 0:e.icon_type)?J`
              <div class="icon">
                <slot name="icon"></slot>
                <slot name="badge"></slot>
              </div>
            `:et}
        ${"none"!==(null===(o=this.appearance)||void 0===o?void 0:o.primary_info)||"none"!==(null===(n=this.appearance)||void 0===n?void 0:n.secondary_info)?J`
              <div class="info">
                <slot name="info"></slot>
              </div>
            `:et}
      </div>
    `}static get styles(){return l`
      :host {
        display: block;
        height: 100%;
      }
      .container {
        height: 100%;
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
        padding: var(--spacing);
        gap: var(--spacing);
      }
      .icon {
        position: relative;
      }
      .icon ::slotted(*[slot="badge"]) {
        position: absolute;
        top: -3px;
        right: -3px;
      }
      :host([rtl]) .icon ::slotted(*[slot="badge"]) {
        right: initial;
        left: -3px;
      }
      .info {
        min-width: 0;
        width: 100%;
        display: flex;
        flex-direction: column;
      }
      .container.vertical {
        flex-direction: column;
      }
      .container.vertical .info {
        text-align: center;
      }
    `}},oc([Kt()],mc.prototype,"appearance",void 0),mc=oc([Bt("mushroom-state-item")],mc)});function wc(t){var e,o;return{layout:null!==(e=t.layout)&&void 0!==e?e:kc(t),fill_container:null!==(o=t.fill_container)&&void 0!==o&&o,primary_info:t.primary_info||$c(t),secondary_info:t.secondary_info||Ec(t),icon_type:t.icon_type||Cc(t)}}function kc(t){return t.vertical?"vertical":"default"}function Cc(t){return t.hide_icon?"none":t.use_entity_picture||t.use_media_artwork?"entity-picture":"icon"}function $c(t){return t.hide_name?"none":"name"}function Ec(t){return t.hide_state?"none":"state"}_c(),yc(),bc();var xc,Ac,Sc,Tc,zc,Mc,Ic,Pc,jc,Nc,Oc,Bc,Dc,Hc,Lc,Rc,Uc,Vc,Fc,Kc,Gc,qc,Yc,Wc,Xc,Zc,Jc,Qc,tu,eu,ou=kt(()=>{Vt(),Oe(),He(),ic(),fc=class extends Nt{constructor(...t){super(...t),this.picture_url=""}render(){return J`
      <div class=${he({container:!0})}>
        <img class="picture" src=${this.picture_url} />
      </div>
    `}static get styles(){return l`
      :host {
        --main-color: var(--primary-text-color);
        --icon-color-disabled: rgb(var(--rgb-disabled));
        --shape-color: rgba(var(--rgb-primary-text-color), 0.05);
        --shape-color-disabled: rgba(var(--rgb-disabled), 0.2);
        flex: none;
      }
      .container {
        position: relative;
        width: var(--icon-size);
        height: var(--icon-size);
        flex: none;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .picture {
        width: 100%;
        height: 100%;
        border-radius: var(--icon-border-radius);
      }
    `}},oc([Kt()],fc.prototype,"picture_url",void 0),fc=oc([Bt("mushroom-shape-avatar")],fc)}),nu=kt(()=>{xc=(t,e)=>{if("number"==typeof t)return 3===e?{mode:"rgb",r:(t>>8&15|t>>4&240)/255,g:(t>>4&15|240&t)/255,b:(15&t|t<<4&240)/255}:4===e?{mode:"rgb",r:(t>>12&15|t>>8&240)/255,g:(t>>8&15|t>>4&240)/255,b:(t>>4&15|240&t)/255,alpha:(15&t|t<<4&240)/255}:6===e?{mode:"rgb",r:(t>>16&255)/255,g:(t>>8&255)/255,b:(255&t)/255}:8===e?{mode:"rgb",r:(t>>24&255)/255,g:(t>>16&255)/255,b:(t>>8&255)/255,alpha:(255&t)/255}:void 0}}),iu=kt(()=>{Ac={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074}}),au=kt(()=>{nu(),iu(),Sc=t=>xc(Ac[t.toLowerCase()],6)}),ru=kt(()=>{nu(),Tc=/^#?([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{4}|[0-9a-f]{3})$/i,zc=t=>{let e;return(e=t.match(Tc))?xc(parseInt(e[1],16),e[1].length):void 0}}),su=kt(()=>{`(?:${Mc="([+-]?\\d*\\.?\\d+(?:[eE][+-]?\\d+)?)"}|none)`,Ic=`${Mc}%`,Pc=`(?:${Mc}%|${Mc})`,jc=`(?:${Mc}%|${Mc}|none)`,Nc=`(?:${Mc}(deg|grad|rad|turn)|${Mc})`,Oc="\\s*,\\s*",new RegExp("^"+jc+"$")}),lu=kt(()=>{su(),Bc=new RegExp(`^rgba?\\(\\s*${Mc}${Oc}${Mc}${Oc}${Mc}\\s*(?:,\\s*${Pc}\\s*)?\\)$`),Dc=new RegExp(`^rgba?\\(\\s*${Ic}${Oc}${Ic}${Oc}${Ic}\\s*(?:,\\s*${Pc}\\s*)?\\)$`),Hc=t=>{let e,o={mode:"rgb"};if(e=t.match(Bc))void 0!==e[1]&&(o.r=e[1]/255),void 0!==e[2]&&(o.g=e[2]/255),void 0!==e[3]&&(o.b=e[3]/255);else{if(!(e=t.match(Dc)))return;void 0!==e[1]&&(o.r=e[1]/100),void 0!==e[2]&&(o.g=e[2]/100),void 0!==e[3]&&(o.b=e[3]/100)}return void 0!==e[4]?o.alpha=Math.max(0,Math.min(1,e[4]/100)):void 0!==e[5]&&(o.alpha=Math.max(0,Math.min(1,+e[5]))),o}}),cu=kt(()=>{yu(),oe(),Lc=(t,e)=>void 0===t?void 0:"object"!=typeof t?eu(t):void 0!==t.mode?t:e?ee(ee({},t),{},{mode:e}):void 0}),uu=kt(()=>{du(),cu(),Rc=(t="rgb")=>e=>void 0!==(e=Lc(e,t))?e.mode===t?e:Uc[e.mode][t]?Uc[e.mode][t](e):"rgb"===t?Uc[e.mode].rgb(e):Uc.rgb[t](Uc[e.mode].rgb(e)):void 0}),du=kt(()=>{uu(),oe(),Uc={},Vc={},Fc=[],Kc={},Gc=t=>t,qc=t=>(Uc[t.mode]=ee(ee({},Uc[t.mode]),t.toMode),Object.keys(t.fromMode||{}).forEach(e=>{Uc[e]||(Uc[e]={}),Uc[e][t.mode]=t.fromMode[e]}),t.ranges||(t.ranges={}),t.difference||(t.difference={}),t.channels.forEach(e=>{if(void 0===t.ranges[e]&&(t.ranges[e]=[0,1]),!t.interpolate[e])throw new Error(`Missing interpolator for: ${e}`);"function"==typeof t.interpolate[e]&&(t.interpolate[e]={use:t.interpolate[e]}),t.interpolate[e].fixup||(t.interpolate[e].fixup=Gc)}),Vc[t.mode]=t,(t.parse||[]).forEach(e=>{Wc(e,t.mode)}),Rc(t.mode)),Yc=t=>Vc[t],Wc=(t,e)=>{if("string"==typeof t){if(!e)throw new Error("'mode' required when 'parser' is a string");Kc[t]=e}else"function"==typeof t&&Fc.indexOf(t)<0&&Fc.push(t)}});function hu(t){let e=t[Qc],o=t[Qc+1];return"-"===e||"+"===e?/\d/.test(o)||"."===o&&/\d/.test(t[Qc+2]):/\d/.test("."===e?o:e)}function pu(t){if(Qc>=t.length)return!1;let e=t[Qc];if(Xc.test(e))return!0;if("-"===e){if(t.length-Qc<2)return!1;let e=t[Qc+1];return!("-"!==e&&!Xc.test(e))}return!1}function mu(t){let e="";if("-"!==t[Qc]&&"+"!==t[Qc]||(e+=t[Qc++]),e+=fu(t),"."===t[Qc]&&/\d/.test(t[Qc+1])&&(e+=t[Qc++]+fu(t)),"e"!==t[Qc]&&"E"!==t[Qc]||("-"!==t[Qc+1]&&"+"!==t[Qc+1]||!/\d/.test(t[Qc+2])?/\d/.test(t[Qc+1])&&(e+=t[Qc++]+fu(t)):e+=t[Qc++]+t[Qc++]+fu(t)),pu(t)){let o=_u(t);return"deg"===o||"rad"===o||"turn"===o||"grad"===o?{type:Jc.Hue,value:e*tu[o]}:void 0}return"%"===t[Qc]?(Qc++,{type:Jc.Percentage,value:+e}):{type:Jc.Number,value:+e}}function fu(t){let e="";for(;/\d/.test(t[Qc]);)e+=t[Qc++];return e}function _u(t){let e="";for(;Qc<t.length&&Zc.test(t[Qc]);)e+=t[Qc++];return e}function gu(t){let e=_u(t);return"("===t[Qc]?(Qc++,{type:Jc.Function,value:e}):"none"===e?{type:Jc.None,value:void 0}:{type:Jc.Ident,value:e}}function vu(t,e){const o=[];let n;for(;t._i<t.length;)if(n=t[t._i++],n.type===Jc.None||n.type===Jc.Number||n.type===Jc.Alpha||n.type===Jc.Percentage||e&&n.type===Jc.Hue)o.push(n);else{if(n.type!==Jc.ParenClose)return;if(t._i<t.length)return}if(!(o.length<3||o.length>4)){if(4===o.length){if(o[3].type!==Jc.Alpha)return;o[3]=o[3].value}return 3===o.length&&o.push({type:Jc.None,value:void 0}),o.every(t=>t.type!==Jc.Alpha)?o:void 0}}var yu=kt(()=>{du(),Xc=/[^\x00-\x7F]|[a-zA-Z_]/,Zc=/[^\x00-\x7F]|[-\w]/,Jc={Function:"function",Ident:"ident",Number:"number",Percentage:"percentage",ParenClose:")",None:"none",Hue:"hue",Alpha:"alpha"},Qc=0,tu={deg:1,rad:180/Math.PI,grad:.9,turn:360},eu=t=>{if("string"!=typeof t)return;const e=function(t=""){let e,o=t.trim(),n=[];for(Qc=0;Qc<o.length;)if(e=o[Qc++],"\n"!==e&&"\t"!==e&&" "!==e){if(","===e)return;if(")"!==e){if("+"===e){if(Qc--,hu(o)){n.push(mu(o));continue}return}if("-"===e){if(Qc--,hu(o)){n.push(mu(o));continue}if(pu(o)){n.push({type:Jc.Ident,value:_u(o)});continue}return}if("."===e){if(Qc--,hu(o)){n.push(mu(o));continue}return}if("/"===e){for(;Qc<o.length&&("\n"===o[Qc]||"\t"===o[Qc]||" "===o[Qc]);)Qc++;let t;if(hu(o)&&(t=mu(o),t.type!==Jc.Hue)){n.push({type:Jc.Alpha,value:t});continue}if(pu(o)&&"none"===_u(o)){n.push({type:Jc.Alpha,value:{type:Jc.None,value:void 0}});continue}return}if(/\d/.test(e))Qc--,n.push(mu(o));else{if(!Xc.test(e))return;Qc--,n.push(gu(o))}}else n.push({type:Jc.ParenClose})}else for(;Qc<o.length&&("\n"===o[Qc]||"\t"===o[Qc]||" "===o[Qc]);)Qc++;return n}(t),o=e?function(t,e){t._i=0;let o=t[t._i++];if(!o||o.type!==Jc.Function)return;let n=vu(t,e);return n?(n.unshift(o.value),n):void 0}(e,!0):void 0;let n,i=0,a=Fc.length;for(;i<a;)if(void 0!==(n=Fc[i++](t,o)))return n;return e?function(t){t._i=0;let e=t[t._i++];if(!e||e.type!==Jc.Function||"color"!==e.value)return;if(e=t[t._i++],e.type!==Jc.Ident)return;const o=Kc[e.value];if(!o)return;const n={mode:o},i=vu(t,!1);if(!i)return;const a=Yc(o).channels;for(let r,s,l=0;l<a.length;l++)r=i[l],s=a[l],r.type!==Jc.None&&(n[s]=r.type===Jc.Number?r.value:r.value/100,"alpha"===s&&(n[s]=Math.max(0,Math.min(1,n[s]))));return n}(e):void 0}});function bu(t,e){if(!e||"rgb"!==e[0]&&"rgba"!==e[0])return;const o={mode:"rgb"},[,n,i,a,r]=e;return n.type!==Jc.Hue&&i.type!==Jc.Hue&&a.type!==Jc.Hue?(n.type!==Jc.None&&(o.r=n.type===Jc.Number?n.value/255:n.value/100),i.type!==Jc.None&&(o.g=i.type===Jc.Number?i.value/255:i.value/100),a.type!==Jc.None&&(o.b=a.type===Jc.Number?a.value/255:a.value/100),r.type!==Jc.None&&(o.alpha=Math.min(1,Math.max(0,r.type===Jc.Number?r.value:r.value/100))),o):void 0}var wu,ku,Cu,$u,Eu,xu,Au,Su,Tu,zu,Mu,Iu,Pu,ju,Nu,Ou,Bu,Du,Hu,Lu,Ru,Uu,Vu,Fu,Ku,Gu,qu,Yu,Wu,Xu,Zu,Ju,Qu,td,ed,od,nd,id,ad,rd,sd,ld,cd,ud,dd,hd,pd,md,fd,_d,gd,vd,yd,bd,wd,kd,Cd=kt(()=>{yu()}),$d=kt(()=>{wu=t=>"transparent"===t?{mode:"rgb",r:0,g:0,b:0,alpha:0}:void 0}),Ed=kt(()=>{ku=(t,e,o)=>t+o*(e-t)}),xd=kt(()=>{Cu=t=>{let e=[];for(let o=0;o<t.length-1;o++){let n=t[o],i=t[o+1];void 0===n&&void 0===i?e.push(void 0):void 0!==n&&void 0!==i?e.push([n,i]):e.push(void 0!==n?[n,n]:[i,i])}return e},$u=t=>e=>{let o=Cu(e);return e=>{let n=e*o.length,i=e>=1?o.length-1:Math.max(Math.floor(n),0),a=o[i];return void 0===a?void 0:t(a[0],a[1],n-i)}}}),Ad=kt(()=>{Ed(),xd(),Eu=$u(ku)}),Sd=kt(()=>{xu=t=>{let e=!1,o=t.map(t=>void 0!==t?(e=!0,t):1);return e?o:t}}),Td=kt(()=>{au(),ru(),lu(),Cd(),$d(),Ad(),Sd(),Au={mode:"rgb",channels:["r","g","b","alpha"],parse:[bu,zc,Hc,Sc,wu,"srgb"],serialize:"srgb",interpolate:{r:Eu,g:Eu,b:Eu,alpha:{use:Eu,fixup:xu}},gamut:!0,white:{r:1,g:1,b:1},black:{r:0,g:0,b:0}}}),zd=kt(()=>{Su=(t=0)=>Math.pow(Math.abs(t),563/256)*Math.sign(t),Tu=t=>{let e=Su(t.r),o=Su(t.g),n=Su(t.b),i={mode:"xyz65",x:.5766690429101305*e+.1855582379065463*o+.1882286462349947*n,y:.297344975250536*e+.6273635662554661*o+.0752914584939979*n,z:.0270313613864123*e+.0706888525358272*o+.9913375368376386*n};return void 0!==t.alpha&&(i.alpha=t.alpha),i}}),Md=kt(()=>{zu=t=>Math.pow(Math.abs(t),256/563)*Math.sign(t),Mu=({x:t,y:e,z:o,alpha:n})=>{void 0===t&&(t=0),void 0===e&&(e=0),void 0===o&&(o=0);let i={mode:"a98",r:zu(2.0415879038107465*t-.5650069742788597*e-.3447313507783297*o),g:zu(-.9692436362808798*t+1.8759675015077206*e+.0415550574071756*o),b:zu(.0134442806320312*t-.1183623922310184*e+1.0151749943912058*o)};return void 0!==n&&(i.alpha=n),i}}),Id=kt(()=>{Iu=(t=0)=>{const e=Math.abs(t);return e<=.04045?t/12.92:(Math.sign(t)||1)*Math.pow((e+.055)/1.055,2.4)},Pu=({r:t,g:e,b:o,alpha:n})=>{let i={mode:"lrgb",r:Iu(t),g:Iu(e),b:Iu(o)};return void 0!==n&&(i.alpha=n),i}}),Pd=kt(()=>{Id(),ju=t=>{let{r:e,g:o,b:n,alpha:i}=Pu(t),a={mode:"xyz65",x:.4123907992659593*e+.357584339383878*o+.1804807884018343*n,y:.2126390058715102*e+.715168678767756*o+.0721923153607337*n,z:.0193308187155918*e+.119194779794626*o+.9505321522496607*n};return void 0!==i&&(a.alpha=i),a}}),jd=kt(()=>{Nu=(t=0)=>{const e=Math.abs(t);return e>.0031308?(Math.sign(t)||1)*(1.055*Math.pow(e,1/2.4)-.055):12.92*t},Ou=({r:t,g:e,b:o,alpha:n},i="rgb")=>{let a={mode:i,r:Nu(t),g:Nu(e),b:Nu(o)};return void 0!==n&&(a.alpha=n),a}}),Nd=kt(()=>{jd(),Bu=({x:t,y:e,z:o,alpha:n})=>{void 0===t&&(t=0),void 0===e&&(e=0),void 0===o&&(o=0);let i=Ou({r:3.2409699419045226*t-1.537383177570094*e-.4986107602930034*o,g:-.9692436362808796*t+1.8759675015077204*e+.0415550574071756*o,b:.0556300796969936*t-.2039769588889765*e+1.0569715142428784*o});return void 0!==n&&(i.alpha=n),i}}),Od=kt(()=>{Td(),zd(),Md(),Pd(),Nd(),oe(),Du=ee(ee({},Au),{},{mode:"a98",parse:["a98-rgb"],serialize:"a98-rgb",fromMode:{rgb:t=>Mu(ju(t)),xyz65:Mu},toMode:{rgb:t=>Bu(Tu(t)),xyz65:Tu}})}),Bd=kt(()=>{Hu=t=>(t%=360)<0?t+360:t}),Dd=kt(()=>{Bd(),Lu=(t,e)=>t.map((o,n,i)=>{if(void 0===o)return o;let a=Hu(o);return 0===n||void 0===t[n-1]?a:e(a-Hu(i[n-1]))}).reduce((t,e)=>t.length&&void 0!==e&&void 0!==t[t.length-1]?(t.push(e+t[t.length-1]),t):(t.push(e),t),[]),Ru=t=>Lu(t,t=>Math.abs(t)<=180?t:t-360*Math.sign(t))}),Hd=kt(()=>{Uu=[-.14861,1.78277,-.29227,-.90649,1.97294,0],Vu=Math.PI/180,Fu=180/Math.PI}),Ld=kt(()=>{Hd(),Ku=Uu[3]*Uu[4],Gu=Uu[1]*Uu[4],qu=Uu[1]*Uu[2]-Uu[0]*Uu[3],Yu=({r:t,g:e,b:o,alpha:n})=>{void 0===t&&(t=0),void 0===e&&(e=0),void 0===o&&(o=0);let i=(qu*o+t*Ku-e*Gu)/(qu+Ku-Gu),a=o-i,r=(Uu[4]*(e-i)-Uu[2]*a)/Uu[3],s={mode:"cubehelix",l:i,s:0===i||1===i?void 0:Math.sqrt(a*a+r*r)/(Uu[4]*i*(1-i))};return s.s&&(s.h=Math.atan2(r,a)*Fu-120),void 0!==n&&(s.alpha=n),s}}),Rd=kt(()=>{Hd(),Wu=({h:t,s:e,l:o,alpha:n})=>{let i={mode:"rgb"};t=(void 0===t?0:t+120)*Vu,void 0===o&&(o=0);let a=void 0===e?0:e*o*(1-o),r=Math.cos(t),s=Math.sin(t);return i.r=o+a*(Uu[0]*r+Uu[1]*s),i.g=o+a*(Uu[2]*r+Uu[3]*s),i.b=o+a*(Uu[4]*r+Uu[5]*s),void 0!==n&&(i.alpha=n),i}}),Ud=kt(()=>{Bd(),Xu=(t,e)=>{if(void 0===t.h||void 0===e.h||!t.s||!e.s)return 0;let o=Hu(t.h),n=Hu(e.h),i=Math.sin((n-o+360)/2*Math.PI/180);return 2*Math.sqrt(t.s*e.s)*i},Zu=(t,e)=>{if(void 0===t.h||void 0===e.h)return 0;let o=Hu(t.h),n=Hu(e.h);return Math.abs(n-o)>180?o-(n-360*Math.sign(n-o)):n-o},Ju=(t,e)=>{if(void 0===t.h||void 0===e.h||!t.c||!e.c)return 0;let o=Hu(t.h),n=Hu(e.h),i=Math.sin((n-o+360)/2*Math.PI/180);return 2*Math.sqrt(t.c*e.c)*i}}),Vd=kt(()=>{Qu=t=>{let e=t.reduce((t,e)=>{if(void 0!==e){let o=e*Math.PI/180;t.sin+=Math.sin(o),t.cos+=Math.cos(o)}return t},{sin:0,cos:0}),o=180*Math.atan2(e.sin,e.cos)/Math.PI;return o<0?360+o:o}}),Fd=kt(()=>{Dd(),Sd(),Ad(),Ld(),Rd(),Ud(),Vd(),td={mode:"cubehelix",channels:["h","s","l","alpha"],parse:["--cubehelix"],serialize:"--cubehelix",ranges:{h:[0,360],s:[0,4.614],l:[0,1]},fromMode:{rgb:Yu},toMode:{rgb:Wu},interpolate:{h:{use:Eu,fixup:Ru},s:Eu,l:Eu,alpha:{use:Eu,fixup:xu}},difference:{h:Xu},average:{h:Qu}}}),Kd=kt(()=>{Bd(),ed=({l:t,a:e,b:o,alpha:n},i="lch")=>{void 0===e&&(e=0),void 0===o&&(o=0);let a=Math.sqrt(e*e+o*o),r={mode:i,l:t,c:a};return a&&(r.h=Hu(180*Math.atan2(o,e)/Math.PI)),void 0!==n&&(r.alpha=n),r}}),Gd=kt(()=>{od=({l:t,c:e,h:o,alpha:n},i="lab")=>{void 0===o&&(o=0);let a={mode:i,l:t,a:e?e*Math.cos(o/180*Math.PI):0,b:e?e*Math.sin(o/180*Math.PI):0};return void 0!==n&&(a.alpha=n),a}}),qd=kt(()=>{nd=Math.pow(29,3)/Math.pow(3,3),id=Math.pow(6,3)/Math.pow(29,3)}),Yd=kt(()=>{ad={X:.3457/.3585,Y:1,Z:.2958/.3585},rd={X:.3127/.329,Y:1,Z:.3583/.329},Math.pow(29,3)/Math.pow(3,3),Math.pow(6,3)/Math.pow(29,3)}),Wd=kt(()=>{qd(),Yd(),sd=t=>Math.pow(t,3)>id?Math.pow(t,3):(116*t-16)/nd,ld=({l:t,a:e,b:o,alpha:n})=>{void 0===t&&(t=0),void 0===e&&(e=0),void 0===o&&(o=0);let i=(t+16)/116,a=i-o/200,r={mode:"xyz65",x:sd(e/500+i)*rd.X,y:sd(i)*rd.Y,z:sd(a)*rd.Z};return void 0!==n&&(r.alpha=n),r}}),Xd=kt(()=>{Wd(),Nd(),cd=t=>Bu(ld(t))}),Zd=kt(()=>{qd(),Yd(),ud=t=>t>id?Math.cbrt(t):(nd*t+16)/116,dd=({x:t,y:e,z:o,alpha:n})=>{void 0===t&&(t=0),void 0===e&&(e=0),void 0===o&&(o=0);let i=ud(t/rd.X),a=ud(e/rd.Y),r={mode:"lab65",l:116*a-16,a:500*(i-a),b:200*(a-ud(o/rd.Z))};return void 0!==n&&(r.alpha=n),r}}),Jd=kt(()=>{Pd(),Zd(),hd=t=>{let e=dd(ju(t));return t.r===t.b&&t.b===t.g&&(e.a=e.b=0),e}}),Qd=kt(()=>{pd=26/180*Math.PI,md=Math.cos(pd),fd=Math.sin(pd),_d=100/Math.log(1.39)}),th=kt(()=>{Qd(),gd=({l:t,c:e,h:o,alpha:n})=>{void 0===t&&(t=0),void 0===e&&(e=0),void 0===o&&(o=0);let i={mode:"lab65",l:(Math.exp(1*t/_d)-1)/.0039},a=(Math.exp(.0435*e*1*1)-1)/.075,r=a*Math.cos(o/180*Math.PI-pd),s=a*Math.sin(o/180*Math.PI-pd);return i.a=r*md-s/.83*fd,i.b=r*fd+s/.83*md,void 0!==n&&(i.alpha=n),i}}),eh=kt(()=>{Qd(),Bd(),vd=({l:t,a:e,b:o,alpha:n})=>{void 0===t&&(t=0),void 0===e&&(e=0),void 0===o&&(o=0);let i=e*md+o*fd,a=.83*(o*md-e*fd),r=Math.sqrt(i*i+a*a),s={mode:"dlch",l:_d/1*Math.log(1+.0039*t),c:Math.log(1+.075*r)/.0435};return s.c&&(s.h=Hu((Math.atan2(a,i)+pd)/Math.PI*180)),void 0!==n&&(s.alpha=n),s}}),oh=kt(()=>{Kd(),Gd(),Xd(),Jd(),th(),eh(),Ad(),Sd(),yd=t=>gd(ed(t,"dlch")),bd=t=>od(vd(t),"dlab"),wd={mode:"dlab",parse:["--din99o-lab"],serialize:"--din99o-lab",toMode:{lab65:yd,rgb:t=>cd(yd(t))},fromMode:{lab65:bd,rgb:t=>bd(hd(t))},channels:["l","a","b","alpha"],ranges:{l:[0,100],a:[-40.09,45.501],b:[-40.469,44.344]},interpolate:{l:Eu,a:Eu,b:Eu,alpha:{use:Eu,fixup:xu}}}}),nh=kt(()=>{Kd(),Gd(),th(),eh(),Xd(),Jd(),Dd(),Sd(),Ad(),Ud(),Vd(),kd={mode:"dlch",parse:["--din99o-lch"],serialize:"--din99o-lch",toMode:{lab65:gd,dlab:t=>od(t,"dlab"),rgb:t=>cd(gd(t))},fromMode:{lab65:vd,dlab:t=>ed(t,"dlch"),rgb:t=>vd(hd(t))},channels:["l","c","h","alpha"],ranges:{l:[0,100],c:[0,51.484],h:[0,360]},interpolate:{l:Eu,c:Eu,h:{use:Eu,fixup:Ru},alpha:{use:Eu,fixup:xu}},difference:{h:Ju},average:{h:Qu}}});function ih({h:t,s:e,i:o,alpha:n}){t=Hu(void 0!==t?t:0),void 0===e&&(e=0),void 0===o&&(o=0);let i,a=Math.abs(t/60%2-1);switch(Math.floor(t/60)){case 0:i={r:o*(1+e*(3/(2-a)-1)),g:o*(1+e*(3*(1-a)/(2-a)-1)),b:o*(1-e)};break;case 1:i={r:o*(1+e*(3*(1-a)/(2-a)-1)),g:o*(1+e*(3/(2-a)-1)),b:o*(1-e)};break;case 2:i={r:o*(1-e),g:o*(1+e*(3/(2-a)-1)),b:o*(1+e*(3*(1-a)/(2-a)-1))};break;case 3:i={r:o*(1-e),g:o*(1+e*(3*(1-a)/(2-a)-1)),b:o*(1+e*(3/(2-a)-1))};break;case 4:i={r:o*(1+e*(3*(1-a)/(2-a)-1)),g:o*(1-e),b:o*(1+e*(3/(2-a)-1))};break;case 5:i={r:o*(1+e*(3/(2-a)-1)),g:o*(1-e),b:o*(1+e*(3*(1-a)/(2-a)-1))};break;default:i={r:o*(1-e),g:o*(1-e),b:o*(1-e)}}return i.mode="rgb",void 0!==n&&(i.alpha=n),i}var ah=kt(()=>{Bd()});function rh({r:t,g:e,b:o,alpha:n}){void 0===t&&(t=0),void 0===e&&(e=0),void 0===o&&(o=0);let i=Math.max(t,e,o),a=Math.min(t,e,o),r={mode:"hsi",s:t+e+o===0?0:1-3*a/(t+e+o),i:(t+e+o)/3};return i-a!==0&&(r.h=60*(i===t?(e-o)/(i-a)+6*(e<o):i===e?(o-t)/(i-a)+2:(t-e)/(i-a)+4)),void 0!==n&&(r.alpha=n),r}var sh,lh=kt(()=>{}),ch=kt(()=>{ah(),lh(),Dd(),Sd(),Ad(),Ud(),Vd(),sh={mode:"hsi",toMode:{rgb:ih},parse:["--hsi"],serialize:"--hsi",fromMode:{rgb:rh},channels:["h","s","i","alpha"],ranges:{h:[0,360]},gamut:"rgb",interpolate:{h:{use:Eu,fixup:Ru},s:Eu,i:Eu,alpha:{use:Eu,fixup:xu}},difference:{h:Xu},average:{h:Qu}}});function uh({h:t,s:e,l:o,alpha:n}){t=Hu(void 0!==t?t:0),void 0===e&&(e=0),void 0===o&&(o=0);let i,a=o+e*(o<.5?o:1-o),r=a-2*(a-o)*Math.abs(t/60%2-1);switch(Math.floor(t/60)){case 0:i={r:a,g:r,b:2*o-a};break;case 1:i={r:r,g:a,b:2*o-a};break;case 2:i={r:2*o-a,g:a,b:r};break;case 3:i={r:2*o-a,g:r,b:a};break;case 4:i={r:r,g:2*o-a,b:a};break;case 5:i={r:a,g:2*o-a,b:r};break;default:i={r:2*o-a,g:2*o-a,b:2*o-a}}return i.mode="rgb",void 0!==n&&(i.alpha=n),i}var dh=kt(()=>{Bd()});function hh({r:t,g:e,b:o,alpha:n}){void 0===t&&(t=0),void 0===e&&(e=0),void 0===o&&(o=0);let i=Math.max(t,e,o),a=Math.min(t,e,o),r={mode:"hsl",s:i===a?0:(i-a)/(1-Math.abs(i+a-1)),l:.5*(i+a)};return i-a!==0&&(r.h=60*(i===t?(e-o)/(i-a)+6*(e<o):i===e?(o-t)/(i-a)+2:(t-e)/(i-a)+4)),void 0!==n&&(r.alpha=n),r}var ph,mh,fh,_h=kt(()=>{}),gh=kt(()=>{ph=(t,e)=>{switch(e){case"deg":return+t;case"rad":return t/Math.PI*180;case"grad":return t/10*9;case"turn":return 360*t}}}),vh=kt(()=>{gh(),su(),mh=new RegExp(`^hsla?\\(\\s*${Nc}${Oc}${Ic}${Oc}${Ic}\\s*(?:,\\s*${Pc}\\s*)?\\)$`),fh=t=>{let e=t.match(mh);if(!e)return;let o={mode:"hsl"};return void 0!==e[3]?o.h=+e[3]:void 0!==e[1]&&void 0!==e[2]&&(o.h=ph(e[1],e[2])),void 0!==e[4]&&(o.s=Math.min(Math.max(0,e[4]/100),1)),void 0!==e[5]&&(o.l=Math.min(Math.max(0,e[5]/100),1)),void 0!==e[6]?o.alpha=Math.max(0,Math.min(1,e[6]/100)):void 0!==e[7]&&(o.alpha=Math.max(0,Math.min(1,+e[7]))),o}});function yh(t,e){if(!e||"hsl"!==e[0]&&"hsla"!==e[0])return;const o={mode:"hsl"},[,n,i,a,r]=e;if(n.type!==Jc.None){if(n.type===Jc.Percentage)return;o.h=n.value}if(i.type!==Jc.None){if(i.type===Jc.Hue)return;o.s=i.value/100}if(a.type!==Jc.None){if(a.type===Jc.Hue)return;o.l=a.value/100}return r.type!==Jc.None&&(o.alpha=Math.min(1,Math.max(0,r.type===Jc.Number?r.value:r.value/100))),o}var bh,wh=kt(()=>{yu()}),kh=kt(()=>{dh(),_h(),vh(),wh(),Dd(),Sd(),Ad(),Ud(),Vd(),bh={mode:"hsl",toMode:{rgb:uh},fromMode:{rgb:hh},channels:["h","s","l","alpha"],ranges:{h:[0,360]},gamut:"rgb",parse:[yh,fh],serialize:t=>`hsl(${void 0!==t.h?t.h:"none"} ${void 0!==t.s?100*t.s+"%":"none"} ${void 0!==t.l?100*t.l+"%":"none"}${t.alpha<1?` / ${t.alpha}`:""})`,interpolate:{h:{use:Eu,fixup:Ru},s:Eu,l:Eu,alpha:{use:Eu,fixup:xu}},difference:{h:Xu},average:{h:Qu}}});function Ch({h:t,s:e,v:o,alpha:n}){t=Hu(void 0!==t?t:0),void 0===e&&(e=0),void 0===o&&(o=0);let i,a=Math.abs(t/60%2-1);switch(Math.floor(t/60)){case 0:i={r:o,g:o*(1-e*a),b:o*(1-e)};break;case 1:i={r:o*(1-e*a),g:o,b:o*(1-e)};break;case 2:i={r:o*(1-e),g:o,b:o*(1-e*a)};break;case 3:i={r:o*(1-e),g:o*(1-e*a),b:o};break;case 4:i={r:o*(1-e*a),g:o*(1-e),b:o};break;case 5:i={r:o,g:o*(1-e),b:o*(1-e*a)};break;default:i={r:o*(1-e),g:o*(1-e),b:o*(1-e)}}return i.mode="rgb",void 0!==n&&(i.alpha=n),i}var $h=kt(()=>{Bd()});function Eh({r:t,g:e,b:o,alpha:n}){void 0===t&&(t=0),void 0===e&&(e=0),void 0===o&&(o=0);let i=Math.max(t,e,o),a=Math.min(t,e,o),r={mode:"hsv",s:0===i?0:1-a/i,v:i};return i-a!==0&&(r.h=60*(i===t?(e-o)/(i-a)+6*(e<o):i===e?(o-t)/(i-a)+2:(t-e)/(i-a)+4)),void 0!==n&&(r.alpha=n),r}var xh,Ah=kt(()=>{}),Sh=kt(()=>{$h(),Ah(),Dd(),Sd(),Ad(),Ud(),Vd(),xh={mode:"hsv",toMode:{rgb:Ch},parse:["--hsv"],serialize:"--hsv",fromMode:{rgb:Eh},channels:["h","s","v","alpha"],ranges:{h:[0,360]},gamut:"rgb",interpolate:{h:{use:Eu,fixup:Ru},s:Eu,v:Eu,alpha:{use:Eu,fixup:xu}},difference:{h:Xu},average:{h:Qu}}});function Th({h:t,w:e,b:o,alpha:n}){if(void 0===e&&(e=0),void 0===o&&(o=0),e+o>1){let t=e+o;e/=t,o/=t}return Ch({h:t,s:1===o?1:1-e/(1-o),v:1-o,alpha:n})}var zh=kt(()=>{$h()});function Mh(t){let e=Eh(t);if(void 0===e)return;let o=void 0!==e.s?e.s:0,n=void 0!==e.v?e.v:0,i={mode:"hwb",w:(1-o)*n,b:1-n};return void 0!==e.h&&(i.h=e.h),void 0!==e.alpha&&(i.alpha=e.alpha),i}var Ih=kt(()=>{Ah()});function Ph(t,e){if(!e||"hwb"!==e[0])return;const o={mode:"hwb"},[,n,i,a,r]=e;if(n.type!==Jc.None){if(n.type===Jc.Percentage)return;o.h=n.value}if(i.type!==Jc.None){if(i.type===Jc.Hue)return;o.w=i.value/100}if(a.type!==Jc.None){if(a.type===Jc.Hue)return;o.b=a.value/100}return r.type!==Jc.None&&(o.alpha=Math.min(1,Math.max(0,r.type===Jc.Number?r.value:r.value/100))),o}var jh,Nh,Oh,Bh,Dh,Hh,Lh=kt(()=>{yu()}),Rh=kt(()=>{zh(),Ih(),Lh(),Dd(),Sd(),Ad(),Ud(),Vd(),jh={mode:"hwb",toMode:{rgb:Th},fromMode:{rgb:Mh},channels:["h","w","b","alpha"],ranges:{h:[0,360]},gamut:"rgb",parse:[Ph],serialize:t=>`hwb(${void 0!==t.h?t.h:"none"} ${void 0!==t.w?100*t.w+"%":"none"} ${void 0!==t.b?100*t.b+"%":"none"}${t.alpha<1?` / ${t.alpha}`:""})`,interpolate:{h:{use:Eu,fixup:Ru},w:Eu,b:Eu,alpha:{use:Eu,fixup:xu}},difference:{h:Zu},average:{h:Qu}}}),Uh=kt(()=>{});function Vh(t){if(t<0)return 0;const e=Math.pow(t,1/Oh);return 1e4*Math.pow(Math.max(0,e-Bh)/(Dh-Hh*e),1/Nh)}function Fh(t){if(t<0)return 0;const e=Math.pow(t/1e4,Nh);return Math.pow((Bh+Dh*e)/(1+Hh*e),Oh)}var Kh,Gh,qh,Yh,Wh,Xh,Zh,Jh,Qh,tp,ep,op,np,ip,ap,rp,sp,lp,cp,up,dp,hp,pp,mp,fp,_p,gp,vp,yp=kt(()=>{Nh=.1593017578125,Oh=78.84375,Bh=.8359375,Dh=18.8515625,Hh=18.6875}),bp=kt(()=>{Uh(),yp(),Kh=t=>Math.max(t/203,0),Gh=({i:t,t:e,p:o,alpha:n})=>{void 0===t&&(t=0),void 0===e&&(e=0),void 0===o&&(o=0);const i=Vh(t+.008609037037932761*e+.11102962500302593*o),a=Vh(t-.00860903703793275*e-.11102962500302599*o),r=Vh(t+.5600313357106791*e-.32062717498731885*o),s={mode:"xyz65",x:Kh(2.070152218389422*i-1.3263473389671556*a+.2066510476294051*r),y:Kh(.3647385209748074*i+.680566024947227*a-.0453045459220346*r),z:Kh(-.049747207535812*i-.0492609666966138*a+1.1880659249923042*r)};return void 0!==n&&(s.alpha=n),s}}),wp=kt(()=>{Uh(),yp(),qh=(t=0)=>Math.max(203*t,0),Yh=({x:t,y:e,z:o,alpha:n})=>{const i=qh(t),a=qh(e),r=qh(o),s=Fh(.3592832590121217*i+.6976051147779502*a-.0358915932320289*r),l=Fh(-.1920808463704995*i+1.1004767970374323*a+.0753748658519118*r),c=Fh(.0070797844607477*i+.0748396662186366*a+.8433265453898765*r),u={mode:"itp",i:.5*s+.5*l,t:1.61376953125*s-3.323486328125*l+1.709716796875*c,p:4.378173828125*s-4.24560546875*l-.132568359375*c};return void 0!==n&&(u.alpha=n),u}}),kp=kt(()=>{Ad(),Sd(),bp(),wp(),Pd(),Nd(),Wh={mode:"itp",channels:["i","t","p","alpha"],parse:["--ictcp"],serialize:"--ictcp",toMode:{xyz65:Gh,rgb:t=>Bu(Gh(t))},fromMode:{xyz65:Yh,rgb:t=>Yh(ju(t))},ranges:{i:[0,.581],t:[-.369,.272],p:[-.164,.331]},interpolate:{i:Eu,t:Eu,p:Eu,alpha:{use:Eu,fixup:xu}}}}),Cp=kt(()=>{yp(),Xh=t=>{if(t<0)return 0;let e=Math.pow(t/1e4,Nh);return Math.pow((Bh+Dh*e)/(1+Hh*e),134.03437499999998)},Zh=(t=0)=>Math.max(203*t,0),Jh=({x:t,y:e,z:o,alpha:n})=>{t=Zh(t),e=Zh(e);let i=1.15*t-.15*(o=Zh(o)),a=.66*e+.34*t,r=Xh(.41478972*i+.579999*a+.014648*o),s=Xh(-.20151*i+1.120649*a+.0531008*o),l=Xh(-.0166008*i+.2648*a+.6684799*o),c=(r+s)/2,u={mode:"jab",j:.44*c/(1-.56*c)-16295499532821565e-27,a:3.524*r-4.066708*s+.542708*l,b:.199076*r+1.096799*s-1.295875*l};return void 0!==n&&(u.alpha=n),u}}),$p=kt(()=>{yp(),Qh=16295499532821565e-27,tp=t=>{if(t<0)return 0;let e=Math.pow(t,.007460772656268216);return 1e4*Math.pow((Bh-e)/(Hh*e-Dh),1/Nh)},ep=t=>t/203,op=({j:t,a:e,b:o,alpha:n})=>{void 0===t&&(t=0),void 0===e&&(e=0),void 0===o&&(o=0);let i=(t+Qh)/(.44+.56*(t+Qh)),a=tp(i+.13860504*e+.058047316*o),r=tp(i-.13860504*e-.058047316*o),s=tp(i-.096019242*e-.8118919*o),l={mode:"xyz65",x:ep(1.661373024652174*a-.914523081304348*r+.23136208173913045*s),y:ep(-.3250758611844533*a+1.571847026732543*r-.21825383453227928*s),z:ep(-.090982811*a-.31272829*r+1.5227666*s)};return void 0!==n&&(l.alpha=n),l}}),Ep=kt(()=>{Cp(),Pd(),np=t=>{let e=Jh(ju(t));return t.r===t.b&&t.b===t.g&&(e.a=e.b=0),e}}),xp=kt(()=>{Nd(),$p(),ip=t=>Bu(op(t))}),Ap=kt(()=>{Cp(),$p(),Ep(),xp(),Ad(),Sd(),ap={mode:"jab",channels:["j","a","b","alpha"],parse:["--jzazbz"],serialize:"--jzazbz",fromMode:{rgb:np,xyz65:Jh},toMode:{rgb:ip,xyz65:op},ranges:{j:[0,.222],a:[-.109,.129],b:[-.185,.134]},interpolate:{j:Eu,a:Eu,b:Eu,alpha:{use:Eu,fixup:xu}}}}),Sp=kt(()=>{Bd(),rp=({j:t,a:e,b:o,alpha:n})=>{void 0===e&&(e=0),void 0===o&&(o=0);let i=Math.sqrt(e*e+o*o),a={mode:"jch",j:t,c:i};return i&&(a.h=Hu(180*Math.atan2(o,e)/Math.PI)),void 0!==n&&(a.alpha=n),a}}),Tp=kt(()=>{sp=({j:t,c:e,h:o,alpha:n})=>{void 0===o&&(o=0);let i={mode:"jab",j:t,a:e?e*Math.cos(o/180*Math.PI):0,b:e?e*Math.sin(o/180*Math.PI):0};return void 0!==n&&(i.alpha=n),i}}),zp=kt(()=>{Sp(),Tp(),xp(),Ep(),Dd(),Sd(),Ad(),Ud(),Vd(),lp={mode:"jch",parse:["--jzczhz"],serialize:"--jzczhz",toMode:{jab:sp,rgb:t=>ip(sp(t))},fromMode:{rgb:t=>rp(np(t)),jab:rp},channels:["j","c","h","alpha"],ranges:{j:[0,.221],c:[0,.19],h:[0,360]},interpolate:{h:{use:Eu,fixup:Ru},c:Eu,j:Eu,alpha:{use:Eu,fixup:xu}},difference:{h:Ju},average:{h:Qu}}}),Mp=kt(()=>{cp=Math.pow(29,3)/Math.pow(3,3),up=Math.pow(6,3)/Math.pow(29,3)}),Ip=kt(()=>{Mp(),Yd(),dp=t=>Math.pow(t,3)>up?Math.pow(t,3):(116*t-16)/cp,hp=({l:t,a:e,b:o,alpha:n})=>{void 0===t&&(t=0),void 0===e&&(e=0),void 0===o&&(o=0);let i=(t+16)/116,a=i-o/200,r={mode:"xyz50",x:dp(e/500+i)*ad.X,y:dp(i)*ad.Y,z:dp(a)*ad.Z};return void 0!==n&&(r.alpha=n),r}}),Pp=kt(()=>{jd(),pp=({x:t,y:e,z:o,alpha:n})=>{void 0===t&&(t=0),void 0===e&&(e=0),void 0===o&&(o=0);let i=Ou({r:3.1341359569958707*t-1.6173863321612538*e-.4906619460083532*o,g:-.978795502912089*t+1.916254567259524*e+.03344273116131949*o,b:.07195537988411677*t-.2289768264158322*e+1.405386058324125*o});return void 0!==n&&(i.alpha=n),i}}),jp=kt(()=>{Ip(),Pp(),mp=t=>pp(hp(t))}),Np=kt(()=>{Id(),fp=t=>{let{r:e,g:o,b:n,alpha:i}=Pu(t),a={mode:"xyz50",x:.436065742824811*e+.3851514688337912*o+.14307845442264197*n,y:.22249319175623702*e+.7168870538238823*o+.06061979053616537*n,z:.013923904500943465*e+.09708128566574634*o+.7140993584005155*n};return void 0!==i&&(a.alpha=i),a}}),Op=kt(()=>{Mp(),Yd(),_p=t=>t>up?Math.cbrt(t):(cp*t+16)/116,gp=({x:t,y:e,z:o,alpha:n})=>{void 0===t&&(t=0),void 0===e&&(e=0),void 0===o&&(o=0);let i=_p(t/ad.X),a=_p(e/ad.Y),r={mode:"lab",l:116*a-16,a:500*(i-a),b:200*(a-_p(o/ad.Z))};return void 0!==n&&(r.alpha=n),r}}),Bp=kt(()=>{Np(),Op(),vp=t=>{let e=gp(fp(t));return t.r===t.b&&t.b===t.g&&(e.a=e.b=0),e}});function Dp(t,e){if(!e||"lab"!==e[0])return;const o={mode:"lab"},[,n,i,a,r]=e;return n.type!==Jc.Hue&&i.type!==Jc.Hue&&a.type!==Jc.Hue?(n.type!==Jc.None&&(o.l=Math.min(Math.max(0,n.value),100)),i.type!==Jc.None&&(o.a=i.type===Jc.Number?i.value:125*i.value/100),a.type!==Jc.None&&(o.b=a.type===Jc.Number?a.value:125*a.value/100),r.type!==Jc.None&&(o.alpha=Math.min(1,Math.max(0,r.type===Jc.Number?r.value:r.value/100))),o):void 0}var Hp,Lp,Rp=kt(()=>{yu()}),Up=kt(()=>{jp(),Ip(),Bp(),Op(),Rp(),Ad(),Sd(),Hp={mode:"lab",toMode:{xyz50:hp,rgb:mp},fromMode:{xyz50:gp,rgb:vp},channels:["l","a","b","alpha"],ranges:{l:[0,100],a:[-125,125],b:[-125,125]},parse:[Dp],serialize:t=>`lab(${void 0!==t.l?t.l:"none"} ${void 0!==t.a?t.a:"none"} ${void 0!==t.b?t.b:"none"}${t.alpha<1?` / ${t.alpha}`:""})`,interpolate:{l:Eu,a:Eu,b:Eu,alpha:{use:Eu,fixup:xu}}}}),Vp=kt(()=>{Xd(),Wd(),Jd(),Zd(),Up(),oe(),Lp=ee(ee({},Hp),{},{mode:"lab65",parse:["--lab-d65"],serialize:"--lab-d65",toMode:{xyz65:ld,rgb:cd},fromMode:{xyz65:dd,rgb:hd},ranges:{l:[0,100],a:[-125,125],b:[-125,125]}})});function Fp(t,e){if(!e||"lch"!==e[0])return;const o={mode:"lch"},[,n,i,a,r]=e;if(n.type!==Jc.None){if(n.type===Jc.Hue)return;o.l=Math.min(Math.max(0,n.value),100)}if(i.type!==Jc.None&&(o.c=Math.max(0,i.type===Jc.Number?i.value:150*i.value/100)),a.type!==Jc.None){if(a.type===Jc.Percentage)return;o.h=a.value}return r.type!==Jc.None&&(o.alpha=Math.min(1,Math.max(0,r.type===Jc.Number?r.value:r.value/100))),o}var Kp,Gp,qp,Yp,Wp,Xp,Zp,Jp,Qp,tm,em,om,nm,im,am,rm,sm,lm,cm,um,dm,hm,pm,mm,fm=kt(()=>{yu()}),_m=kt(()=>{Kd(),Gd(),jp(),Bp(),fm(),Dd(),Sd(),Ad(),Ud(),Vd(),Kp={mode:"lch",toMode:{lab:od,rgb:t=>mp(od(t))},fromMode:{rgb:t=>ed(vp(t)),lab:ed},channels:["l","c","h","alpha"],ranges:{l:[0,100],c:[0,150],h:[0,360]},parse:[Fp],serialize:t=>`lch(${void 0!==t.l?t.l:"none"} ${void 0!==t.c?t.c:"none"} ${void 0!==t.h?t.h:"none"}${t.alpha<1?` / ${t.alpha}`:""})`,interpolate:{h:{use:Eu,fixup:Ru},c:Eu,l:Eu,alpha:{use:Eu,fixup:xu}},difference:{h:Ju},average:{h:Qu}}}),gm=kt(()=>{Kd(),Gd(),Xd(),Jd(),_m(),oe(),Gp=ee(ee({},Kp),{},{mode:"lch65",parse:["--lch-d65"],serialize:"--lch-d65",toMode:{lab65:t=>od(t,"lab65"),rgb:t=>cd(od(t,"lab65"))},fromMode:{rgb:t=>ed(hd(t),"lch65"),lab65:t=>ed(t,"lch65")},ranges:{l:[0,100],c:[0,150],h:[0,360]}})}),vm=kt(()=>{Bd(),qp=({l:t,u:e,v:o,alpha:n})=>{void 0===e&&(e=0),void 0===o&&(o=0);let i=Math.sqrt(e*e+o*o),a={mode:"lchuv",l:t,c:i};return i&&(a.h=Hu(180*Math.atan2(o,e)/Math.PI)),void 0!==n&&(a.alpha=n),a}}),ym=kt(()=>{Yp=({l:t,c:e,h:o,alpha:n})=>{void 0===o&&(o=0);let i={mode:"luv",l:t,u:e?e*Math.cos(o/180*Math.PI):0,v:e?e*Math.sin(o/180*Math.PI):0};return void 0!==n&&(i.alpha=n),i}}),bm=kt(()=>{Mp(),Yd(),Wp=(t,e,o)=>4*t/(t+15*e+3*o),Xp=(t,e,o)=>9*e/(t+15*e+3*o),Zp=Wp(ad.X,ad.Y,ad.Z),Jp=Xp(ad.X,ad.Y,ad.Z),Qp=t=>t<=up?cp*t:116*Math.cbrt(t)-16,tm=({x:t,y:e,z:o,alpha:n})=>{void 0===t&&(t=0),void 0===e&&(e=0),void 0===o&&(o=0);let i=Qp(e/ad.Y),a=Wp(t,e,o),r=Xp(t,e,o);isFinite(a)&&isFinite(r)?(a=13*i*(a-Zp),r=13*i*(r-Jp)):i=a=r=0;let s={mode:"luv",l:i,u:a,v:r};return void 0!==n&&(s.alpha=n),s}}),wm=kt(()=>{Mp(),Yd(),em=(t,e,o)=>4*t/(t+15*e+3*o),om=(t,e,o)=>9*e/(t+15*e+3*o),nm=em(ad.X,ad.Y,ad.Z),im=om(ad.X,ad.Y,ad.Z),am=({l:t,u:e,v:o,alpha:n})=>{if(void 0===t&&(t=0),0===t)return{mode:"xyz50",x:0,y:0,z:0};void 0===e&&(e=0),void 0===o&&(o=0);let i=e/(13*t)+nm,a=o/(13*t)+im,r=ad.Y*(t<=8?t/cp:Math.pow((t+16)/116,3)),s={mode:"xyz50",x:r*(9*i)/(4*a),y:r,z:r*(12-3*i-20*a)/(4*a)};return void 0!==n&&(s.alpha=n),s}}),km=kt(()=>{vm(),ym(),bm(),wm(),Pp(),Np(),Dd(),Sd(),Ad(),Ud(),Vd(),rm=t=>qp(tm(fp(t))),sm=t=>pp(am(Yp(t))),lm={mode:"lchuv",toMode:{luv:Yp,rgb:sm},fromMode:{rgb:rm,luv:qp},channels:["l","c","h","alpha"],parse:["--lchuv"],serialize:"--lchuv",ranges:{l:[0,100],c:[0,176.956],h:[0,360]},interpolate:{h:{use:Eu,fixup:Ru},c:Eu,l:Eu,alpha:{use:Eu,fixup:xu}},difference:{h:Ju},average:{h:Qu}}}),Cm=kt(()=>{Td(),Id(),jd(),oe(),cm=ee(ee({},Au),{},{mode:"lrgb",toMode:{rgb:Ou},fromMode:{rgb:Pu},parse:["srgb-linear"],serialize:"srgb-linear"})}),$m=kt(()=>{bm(),wm(),Pp(),Np(),Ad(),Sd(),um={mode:"luv",toMode:{xyz50:am,rgb:t=>pp(am(t))},fromMode:{xyz50:tm,rgb:t=>tm(fp(t))},channels:["l","u","v","alpha"],parse:["--luv"],serialize:"--luv",ranges:{l:[0,100],u:[-84.936,175.042],v:[-125.882,87.243]},interpolate:{l:Eu,u:Eu,v:Eu,alpha:{use:Eu,fixup:xu}}}}),Em=kt(()=>{dm=({r:t,g:e,b:o,alpha:n})=>{void 0===t&&(t=0),void 0===e&&(e=0),void 0===o&&(o=0);let i=Math.cbrt(.412221469470763*t+.5363325372617348*e+.0514459932675022*o),a=Math.cbrt(.2119034958178252*t+.6806995506452344*e+.1073969535369406*o),r=Math.cbrt(.0883024591900564*t+.2817188391361215*e+.6299787016738222*o),s={mode:"oklab",l:.210454268309314*i+.7936177747023054*a-.0040720430116193*r,a:1.9779985324311684*i-2.42859224204858*a+.450593709617411*r,b:.0259040424655478*i+.7827717124575296*a-.8086757549230774*r};return void 0!==n&&(s.alpha=n),s}}),xm=kt(()=>{Id(),Em(),hm=t=>{let e=dm(Pu(t));return t.r===t.b&&t.b===t.g&&(e.a=e.b=0),e}}),Am=kt(()=>{pm=({l:t,a:e,b:o,alpha:n})=>{void 0===t&&(t=0),void 0===e&&(e=0),void 0===o&&(o=0);let i=Math.pow(t+.3963377773761749*e+.2158037573099136*o,3),a=Math.pow(t-.1055613458156586*e-.0638541728258133*o,3),r=Math.pow(t-.0894841775298119*e-1.2914855480194092*o,3),s={mode:"lrgb",r:4.076741636075957*i-3.3077115392580616*a+.2309699031821044*r,g:-1.2684379732850317*i+2.6097573492876887*a-.3413193760026573*r,b:-.0041960761386756*i-.7034186179359362*a+1.7076146940746117*r};return void 0!==n&&(s.alpha=n),s}}),Sm=kt(()=>{jd(),Am(),mm=t=>Ou(pm(t))});function Tm(t){const e=.206,o=1.206/1.03;return.5*(o*t-e+Math.sqrt((o*t-e)*(o*t-e)+.12*o*t))}function zm(t){return(t*t+.206*t)/(1.206/1.03*(t+.03))}function Mm(t,e){let o=function(t,e){let o,n,i,a,r,s,l,c;-1.88170328*t-.80936493*e>1?(o=1.19086277,n=1.76576728,i=.59662641,a=.75515197,r=.56771245,s=4.0767416621,l=-3.3077115913,c=.2309699292):1.81444104*t-1.19445276*e>1?(o=.73956515,n=-.45954404,i=.08285427,a=.1254107,r=.14503204,s=-1.2684380046,l=2.6097574011,c=-.3413193965):(o=1.35733652,n=-.00915799,i=-1.1513021,a=-.50559606,r=.00692167,s=-.0041960863,l=-.7034186147,c=1.707614701);let u=o+n*t+i*e+a*t*t+r*t*e,d=.3963377774*t+.2158037573*e,h=-.1055613458*t-.0638541728*e,p=-.0894841775*t-1.291485548*e;{let t=1+u*d,e=1+u*h,o=1+u*p,n=s*(t*t*t)+l*(e*e*e)+c*(o*o*o),i=s*(3*d*t*t)+l*(3*h*e*e)+c*(3*p*o*o);u-=n*i/(i*i-.5*n*(s*(6*d*d*t)+l*(6*h*h*e)+c*(6*p*p*o)))}return u}(t,e),n=pm({l:1,a:o*t,b:o*e}),i=Math.cbrt(1/Math.max(n.r,n.g,n.b));return[i,i*o]}function Im(t,e,o=null){o||(o=Mm(t,e));let n=o[0],i=o[1];return[i/n,i/(1-n)]}function Pm(t,e,o){let n=Mm(e,o),i=function(t,e,o,n,i,a=null){let r;if(a||(a=Mm(t,e)),(o-i)*a[1]-(a[0]-i)*n<=0)r=a[1]*i/(n*a[0]+a[1]*(i-o));else{r=a[1]*(i-1)/(n*(a[0]-1)+a[1]*(i-o));{let a=o-i,s=.3963377774*t+.2158037573*e,l=-.1055613458*t-.0638541728*e,c=-.0894841775*t-1.291485548*e,u=a+n*s,d=a+n*l,h=a+n*c;{let t=i*(1-r)+r*o,e=r*n,a=t+e*s,p=t+e*l,m=t+e*c,f=a*a*a,_=p*p*p,g=m*m*m,v=3*u*a*a,y=3*d*p*p,b=3*h*m*m,w=6*u*u*a,k=6*d*d*p,C=6*h*h*m,$=4.0767416621*f-3.3077115913*_+.2309699292*g-1,E=4.0767416621*v-3.3077115913*y+.2309699292*b,x=E/(E*E-.5*$*(4.0767416621*w-3.3077115913*k+.2309699292*C)),A=-$*x,S=-1.2684380046*f+2.6097574011*_-.3413193965*g-1,T=-1.2684380046*v+2.6097574011*y-.3413193965*b,z=T/(T*T-.5*S*(-1.2684380046*w+2.6097574011*k-.3413193965*C)),M=-S*z,I=-.0041960863*f-.7034186147*_+1.707614701*g-1,P=-.0041960863*v-.7034186147*y+1.707614701*b,j=P/(P*P-.5*I*(-.0041960863*w-.7034186147*k+1.707614701*C)),N=-I*j;A=x>=0?A:1e6,M=z>=0?M:1e6,N=j>=0?N:1e6,r+=Math.min(A,Math.min(M,N))}}}return r}(e,o,t,1,t,n),a=Im(e,o,n),r=t*(.11516993+1/(7.4477897+4.1590124*o+e*(1.75198401*o-2.19557347+e*(-2.13704948-10.02301043*o+e*(5.38770819*o-4.24894561+4.69891013*e))))),s=(1-t)*(.11239642+1/(1.6132032-.68124379*o+e*(.40370612+.90148123*o+e*(.6122399*o-.27087943+e*(.00299215-.45399568*o-.14661872*e))))),l=.9*(i/Math.min(t*a[0],(1-t)*a[1]))*Math.sqrt(Math.sqrt(1/(1/(r*r*r*r)+1/(s*s*s*s))));return r=.4*t,s=.8*(1-t),[Math.sqrt(1/(1/(r*r)+1/(s*s))),l,i]}var jm=kt(()=>{Am()});function Nm(t){const e=void 0!==t.l?t.l:0,o=void 0!==t.a?t.a:0,n=void 0!==t.b?t.b:0,i={mode:"okhsl",l:Tm(e)};void 0!==t.alpha&&(i.alpha=t.alpha);let a=Math.sqrt(o*o+n*n);if(!a)return i.s=0,i;let r,[s,l,c]=Pm(e,o/a,n/a);if(a<l){let t=0,e=.8*s;r=(a-t)/(e+(1-e/l)*(a-t))*.8}else{let t=.2*l*l*1.25*1.25/s;r=.8+(a-l)/(t+(1-t/(c-l))*(a-l))*.2}return r&&(i.s=r,i.h=Hu(180*Math.atan2(n,o)/Math.PI)),i}var Om=kt(()=>{Bd(),jm()});function Bm(t){let e=void 0!==t.h?t.h:0,o=void 0!==t.s?t.s:0,n=void 0!==t.l?t.l:0;const i={mode:"oklab",l:zm(n)};if(void 0!==t.alpha&&(i.alpha=t.alpha),!o||1===n)return i.a=i.b=0,i;let a,r,s,l,c=Math.cos(e/180*Math.PI),u=Math.sin(e/180*Math.PI),[d,h,p]=Pm(i.l,c,u);o<.8?(a=1.25*o,r=0,s=.8*d,l=1-s/h):(a=5*(o-.8),r=h,s=.2*h*h*1.25*1.25/d,l=1-s/(p-h));let m=r+a*s/(1-l*a);return i.a=m*c,i.b=m*u,i}var Dm,Hm=kt(()=>{jm()}),Lm=kt(()=>{xm(),Sm(),Om(),Hm(),kh(),oe(),Dm=ee(ee({},bh),{},{mode:"okhsl",channels:["h","s","l","alpha"],parse:["--okhsl"],serialize:"--okhsl",fromMode:{oklab:Nm,rgb:t=>Nm(hm(t))},toMode:{oklab:Bm,rgb:t=>mm(Bm(t))}})});function Rm(t){let e=void 0!==t.l?t.l:0,o=void 0!==t.a?t.a:0,n=void 0!==t.b?t.b:0,i=Math.sqrt(o*o+n*n),a=i?o/i:1,r=i?n/i:1,[s,l]=Im(a,r),c=1-.5/s,u=l/(i+e*l),d=u*e,h=u*i,p=zm(d),m=h*p/d,f=pm({l:p,a:a*m,b:r*m}),_=Math.cbrt(1/Math.max(f.r,f.g,f.b,0));e/=_,i=i/_*Tm(e)/e,e=Tm(e);const g={mode:"okhsv",s:i?(.5+l)*h/(.5*l+l*c*h):0,v:e?e/d:0};return g.s&&(g.h=Hu(180*Math.atan2(n,o)/Math.PI)),void 0!==t.alpha&&(g.alpha=t.alpha),g}var Um=kt(()=>{Bd(),Am(),jm()});function Vm(t){const e={mode:"oklab"};void 0!==t.alpha&&(e.alpha=t.alpha);const o=void 0!==t.h?t.h:0,n=void 0!==t.s?t.s:0,i=void 0!==t.v?t.v:0,a=Math.cos(o/180*Math.PI),r=Math.sin(o/180*Math.PI),[s,l]=Im(a,r),c=.5,u=1-c/s,d=1-n*c/(c+l-l*u*n),h=n*l*c/(c+l-l*u*n),p=zm(d),m=h*p/d,f=pm({l:p,a:a*m,b:r*m}),_=Math.cbrt(1/Math.max(f.r,f.g,f.b,0)),g=zm(i*d),v=h*g/d;return e.l=g*_,e.a=v*a*_,e.b=v*r*_,e}var Fm,Km=kt(()=>{Am(),jm()}),Gm=kt(()=>{xm(),Sm(),Um(),Km(),Sh(),oe(),Fm=ee(ee({},xh),{},{mode:"okhsv",channels:["h","s","v","alpha"],parse:["--okhsv"],serialize:"--okhsv",fromMode:{oklab:Rm,rgb:t=>Rm(hm(t))},toMode:{oklab:Vm,rgb:t=>mm(Vm(t))}})});function qm(t,e){if(!e||"oklab"!==e[0])return;const o={mode:"oklab"},[,n,i,a,r]=e;return n.type!==Jc.Hue&&i.type!==Jc.Hue&&a.type!==Jc.Hue?(n.type!==Jc.None&&(o.l=Math.min(Math.max(0,n.type===Jc.Number?n.value:n.value/100),1)),i.type!==Jc.None&&(o.a=i.type===Jc.Number?i.value:.4*i.value/100),a.type!==Jc.None&&(o.b=a.type===Jc.Number?a.value:.4*a.value/100),r.type!==Jc.None&&(o.alpha=Math.min(1,Math.max(0,r.type===Jc.Number?r.value:r.value/100))),o):void 0}var Ym,Wm=kt(()=>{yu()}),Xm=kt(()=>{Am(),Em(),xm(),Sm(),Wm(),Up(),oe(),Ym=ee(ee({},Hp),{},{mode:"oklab",toMode:{lrgb:pm,rgb:mm},fromMode:{lrgb:dm,rgb:hm},ranges:{l:[0,1],a:[-.4,.4],b:[-.4,.4]},parse:[qm],serialize:t=>`oklab(${void 0!==t.l?t.l:"none"} ${void 0!==t.a?t.a:"none"} ${void 0!==t.b?t.b:"none"}${t.alpha<1?` / ${t.alpha}`:""})`})});function Zm(t,e){if(!e||"oklch"!==e[0])return;const o={mode:"oklch"},[,n,i,a,r]=e;if(n.type!==Jc.None){if(n.type===Jc.Hue)return;o.l=Math.min(Math.max(0,n.type===Jc.Number?n.value:n.value/100),1)}if(i.type!==Jc.None&&(o.c=Math.max(0,i.type===Jc.Number?i.value:.4*i.value/100)),a.type!==Jc.None){if(a.type===Jc.Percentage)return;o.h=a.value}return r.type!==Jc.None&&(o.alpha=Math.min(1,Math.max(0,r.type===Jc.Number?r.value:r.value/100))),o}var Jm,Qm,tf,ef,of,nf,af,rf,sf,lf,cf,uf,df,hf,pf,mf,ff,_f,gf,vf,yf,bf,wf,kf,Cf,$f,Ef,xf,Af,Sf,Tf,zf,Mf,If,Pf,jf=kt(()=>{yu()}),Nf=kt(()=>{_m(),Kd(),Gd(),Sm(),xm(),jf(),oe(),Jm=ee(ee({},Kp),{},{mode:"oklch",toMode:{oklab:t=>od(t,"oklab"),rgb:t=>mm(od(t,"oklab"))},fromMode:{rgb:t=>ed(hm(t),"oklch"),oklab:t=>ed(t,"oklch")},parse:[Zm],serialize:t=>`oklch(${void 0!==t.l?t.l:"none"} ${void 0!==t.c?t.c:"none"} ${void 0!==t.h?t.h:"none"}${t.alpha<1?` / ${t.alpha}`:""})`,ranges:{l:[0,1],c:[0,.4],h:[0,360]}})}),Of=kt(()=>{Id(),Qm=t=>{let{r:e,g:o,b:n,alpha:i}=Pu(t),a={mode:"xyz65",x:.486570948648216*e+.265667693169093*o+.1982172852343625*n,y:.2289745640697487*e+.6917385218365062*o+.079286914093745*n,z:0*e+.0451133818589026*o+1.043944368900976*n};return void 0!==i&&(a.alpha=i),a}}),Bf=kt(()=>{jd(),tf=({x:t,y:e,z:o,alpha:n})=>{void 0===t&&(t=0),void 0===e&&(e=0),void 0===o&&(o=0);let i=Ou({r:2.4934969119414263*t-.9313836179191242*e-.402710784450717*o,g:-.8294889695615749*t+1.7626640603183465*e+.0236246858419436*o,b:.0358458302437845*t-.0761723892680418*e+.9568845240076871*o},"p3");return void 0!==n&&(i.alpha=n),i}}),Df=kt(()=>{Td(),Of(),Bf(),Pd(),Nd(),oe(),ef=ee(ee({},Au),{},{mode:"p3",parse:["display-p3"],serialize:"display-p3",fromMode:{rgb:t=>tf(ju(t)),xyz65:tf},toMode:{rgb:t=>Bu(Qm(t)),xyz65:Qm}})}),Hf=kt(()=>{of=t=>{let e=Math.abs(t);return e>=1/512?Math.sign(t)*Math.pow(e,1/1.8):16*t},nf=({x:t,y:e,z:o,alpha:n})=>{void 0===t&&(t=0),void 0===e&&(e=0),void 0===o&&(o=0);let i={mode:"prophoto",r:of(1.3457868816471585*t-.2555720873797946*e-.0511018649755453*o),g:of(-.5446307051249019*t+1.5082477428451466*e+.0205274474364214*o),b:of(0*t+0*e+1.2119675456389452*o)};return void 0!==n&&(i.alpha=n),i}}),Lf=kt(()=>{af=(t=0)=>{let e=Math.abs(t);return e>=16/512?Math.sign(t)*Math.pow(e,1.8):t/16},rf=t=>{let e=af(t.r),o=af(t.g),n=af(t.b),i={mode:"xyz50",x:.7977666449006423*e+.1351812974005331*o+.0313477341283922*n,y:.2880748288194013*e+.7118352342418731*o+899369387256e-16*n,z:0*e+0*o+.8251046025104602*n};return void 0!==t.alpha&&(i.alpha=t.alpha),i}}),Rf=kt(()=>{Td(),Hf(),Lf(),Pp(),Np(),oe(),sf=ee(ee({},Au),{},{mode:"prophoto",parse:["prophoto-rgb"],serialize:"prophoto-rgb",fromMode:{xyz50:nf,rgb:t=>nf(fp(t))},toMode:{xyz50:rf,rgb:t=>pp(rf(t))}})}),Uf=kt(()=>{lf=1.09929682680944,cf=t=>{const e=Math.abs(t);return e>.018053968510807?(Math.sign(t)||1)*(lf*Math.pow(e,.45)-(lf-1)):4.5*t},uf=({x:t,y:e,z:o,alpha:n})=>{void 0===t&&(t=0),void 0===e&&(e=0),void 0===o&&(o=0);let i={mode:"rec2020",r:cf(1.7166511879712683*t-.3556707837763925*e-.2533662813736599*o),g:cf(-.6666843518324893*t+1.6164812366349395*e+.0157685458139111*o),b:cf(.0176398574453108*t-.0427706132578085*e+.9421031212354739*o)};return void 0!==n&&(i.alpha=n),i}}),Vf=kt(()=>{df=1.09929682680944,hf=(t=0)=>{let e=Math.abs(t);return e<.08124285829863151?t/4.5:(Math.sign(t)||1)*Math.pow((e+df-1)/df,1/.45)},pf=t=>{let e=hf(t.r),o=hf(t.g),n=hf(t.b),i={mode:"xyz65",x:.6369580483012911*e+.1446169035862083*o+.1688809751641721*n,y:.262700212011267*e+.6779980715188708*o+.059301716469862*n,z:0*e+.0280726930490874*o+1.0609850577107909*n};return void 0!==t.alpha&&(i.alpha=t.alpha),i}}),Ff=kt(()=>{Td(),Uf(),Vf(),Pd(),Nd(),oe(),mf=ee(ee({},Au),{},{mode:"rec2020",fromMode:{xyz65:uf,rgb:t=>uf(ju(t))},toMode:{xyz65:pf,rgb:t=>Bu(pf(t))},parse:["rec2020"],serialize:"rec2020"})}),Kf=kt(()=>{ff=.0037930732552754493,_f=Math.cbrt(ff)}),Gf=kt(()=>{Id(),Kf(),gf=t=>Math.cbrt(t)-_f,vf=t=>{const{r:e,g:o,b:n,alpha:i}=Pu(t),a=gf(.3*e+.622*o+.078*n+ff),r=gf(.23*e+.692*o+.078*n+ff),s={mode:"xyb",x:(a-r)/2,y:(a+r)/2,b:gf(.2434226892454782*e+.2047674442449682*o+.5518098665095535*n+ff)-(a+r)/2};return void 0!==i&&(s.alpha=i),s}}),qf=kt(()=>{jd(),Kf(),yf=t=>Math.pow(t+_f,3),bf=({x:t,y:e,b:o,alpha:n})=>{void 0===t&&(t=0),void 0===e&&(e=0),void 0===o&&(o=0);const i=yf(t+e)-ff,a=yf(e-t)-ff,r=yf(o+e)-ff,s=Ou({r:11.031566904639861*i-9.866943908131562*a-.16462299650829934*r,g:-3.2541473810744237*i+4.418770377582723*a-.16462299650829934*r,b:-3.6588512867136815*i+2.7129230459360922*a+1.9459282407775895*r});return void 0!==n&&(s.alpha=n),s}}),Yf=kt(()=>{Ad(),Sd(),Gf(),qf(),wf={mode:"xyb",channels:["x","y","b","alpha"],parse:["--xyb"],serialize:"--xyb",toMode:{rgb:bf},fromMode:{rgb:vf},ranges:{x:[-.0154,.0281],y:[0,.8453],b:[-.2778,.388]},interpolate:{x:Eu,y:Eu,b:Eu,alpha:{use:Eu,fixup:xu}}}}),Wf=kt(()=>{Pp(),Op(),Np(),Ip(),Ad(),Sd(),kf={mode:"xyz50",parse:["xyz-d50"],serialize:"xyz-d50",toMode:{rgb:pp,lab:gp},fromMode:{rgb:fp,lab:hp},channels:["x","y","z","alpha"],ranges:{x:[0,.964],y:[0,.999],z:[0,.825]},interpolate:{x:Eu,y:Eu,z:Eu,alpha:{use:Eu,fixup:xu}}}}),Xf=kt(()=>{Cf=t=>{let{x:e,y:o,z:n,alpha:i}=t;void 0===e&&(e=0),void 0===o&&(o=0),void 0===n&&(n=0);let a={mode:"xyz50",x:1.0479298208405488*e+.0229467933410191*o-.0501922295431356*n,y:.0296278156881593*e+.990434484573249*o-.0170738250293851*n,z:-.0092430581525912*e+.0150551448965779*o+.7518742899580008*n};return void 0!==i&&(a.alpha=i),a}}),Zf=kt(()=>{$f=t=>{let{x:e,y:o,z:n,alpha:i}=t;void 0===e&&(e=0),void 0===o&&(o=0),void 0===n&&(n=0);let a={mode:"xyz65",x:.9554734527042182*e-.0230985368742614*o+.0632593086610217*n,y:-.0283697069632081*e+1.0099954580058226*o+.021041398966943*n,z:.0123140016883199*e-.0205076964334779*o+1.3303659366080753*n};return void 0!==i&&(a.alpha=i),a}}),Jf=kt(()=>{Nd(),Pd(),Xf(),Zf(),Ad(),Sd(),Ef={mode:"xyz65",toMode:{rgb:Bu,xyz50:Cf},fromMode:{rgb:ju,xyz50:$f},ranges:{x:[0,.95],y:[0,1],z:[0,1.088]},channels:["x","y","z","alpha"],parse:["xyz","xyz-d65"],serialize:"xyz-d65",interpolate:{x:Eu,y:Eu,z:Eu,alpha:{use:Eu,fixup:xu}}}}),Qf=kt(()=>{xf=({r:t,g:e,b:o,alpha:n})=>{void 0===t&&(t=0),void 0===e&&(e=0),void 0===o&&(o=0);const i={mode:"yiq",y:.29889531*t+.58662247*e+.11448223*o,i:.59597799*t-.2741761*e-.32180189*o,q:.21147017*t-.52261711*e+.31114694*o};return void 0!==n&&(i.alpha=n),i}}),t_=kt(()=>{Af=({y:t,i:e,q:o,alpha:n})=>{void 0===t&&(t=0),void 0===e&&(e=0),void 0===o&&(o=0);const i={mode:"rgb",r:t+.95608445*e+.6208885*o,g:t-.27137664*e-.6486059*o,b:t-1.10561724*e+1.70250126*o};return void 0!==n&&(i.alpha=n),i}}),e_=kt(()=>{Qf(),t_(),Ad(),Sd(),Sf={mode:"yiq",toMode:{rgb:Af},fromMode:{rgb:xf},channels:["y","i","q","alpha"],parse:["--yiq"],serialize:"--yiq",ranges:{i:[-.595,.595],q:[-.522,.522]},interpolate:{y:Eu,i:Eu,q:Eu,alpha:{use:Eu,fixup:xu}}}}),o_=kt(()=>{Od(),Fd(),oh(),nh(),ch(),kh(),Sh(),Rh(),kp(),Ap(),zp(),Up(),Vp(),_m(),gm(),km(),Cm(),$m(),Lm(),Gm(),Xm(),Nf(),Df(),Rf(),Ff(),Td(),Yf(),Wf(),Jf(),e_(),du(),uu(),cu(),iu(),Dd(),Sd(),Vd(),Ad(),xd(),Ed(),Ud(),oe(),yu(),wh(),Lh(),Rp(),fm(),au(),$d(),ru(),Cd(),vh(),lu(),Wm(),jf(),zd(),Rd(),th(),ah(),dh(),$h(),zh(),bp(),Sp(),xp(),$p(),Tp(),eh(),Xd(),Wd(),Kd(),jp(),Ip(),Gd(),ym(),Em(),jd(),vm(),wm(),Hm(),Km(),Am(),Om(),Um(),Sm(),Of(),Lf(),Vf(),Ld(),lh(),_h(),Ah(),Ih(),Ep(),Bp(),Jd(),Id(),xm(),Gf(),Np(),Pd(),Qf(),qf(),Op(),bm(),Hf(),Pp(),Zf(),Md(),wp(),Cp(),Zd(),Bf(),Uf(),Nd(),Xf(),t_(),qc(Du),qc(td),qc(wd),qc(kd),qc(sh),qc(bh),Tf=qc(xh),qc(jh),qc(Wh),qc(ap),qc(lp),qc(Hp),qc(Lp),qc(Kp),qc(Gp),qc(lm),qc(cm),qc(um),qc(Dm),qc(Fm),qc(Ym),qc(Jm),qc(ef),qc(sf),qc(mf),zf=qc(Au),qc(wf),qc(kf),qc(Ef),qc(Sf)});function n_(t){if("primary"===t||"accent"===t)return`var(--rgb-${t}-color)`;if(Mf.includes(t))return`var(--rgb-${t})`;if(t.startsWith("#"))try{const e=zf(t);if(e){const{r:t,g:o,b:n}=e;return`${Math.round(255*t)}, ${Math.round(255*o)}, ${Math.round(255*n)}`}return""}catch(e){return""}return t}var i_,a_,r_,s_=kt(()=>{o_(),Vt(),Mf=["primary","accent","red","pink","purple","deep-purple","indigo","blue","light-blue","cyan","teal","green","light-green","lime","yellow","amber","orange","deep-orange","brown","light-grey","grey","dark-grey","blue-grey","black","white","disabled"],If=l`
  --default-red: 244, 67, 54;
  --default-pink: 233, 30, 99;
  --default-purple: 146, 107, 199;
  --default-deep-purple: 110, 65, 171;
  --default-indigo: 63, 81, 181;
  --default-blue: 33, 150, 243;
  --default-light-blue: 3, 169, 244;
  --default-cyan: 0, 188, 212;
  --default-teal: 0, 150, 136;
  --default-green: 76, 175, 80;
  --default-light-green: 139, 195, 74;
  --default-lime: 205, 220, 57;
  --default-yellow: 255, 235, 59;
  --default-amber: 255, 193, 7;
  --default-orange: 255, 152, 0;
  --default-deep-orange: 255, 111, 34;
  --default-brown: 121, 85, 72;
  --default-light-grey: 189, 189, 189;
  --default-grey: 158, 158, 158;
  --default-dark-grey: 96, 96, 96;
  --default-blue-grey: 96, 125, 139;
  --default-black: 0, 0, 0;
  --default-white: 255, 255, 255;
  --default-disabled: 189, 189, 189;
`,Pf=l`
  --default-disabled: 111, 111, 111;
`}),l_=kt(()=>{Vt(),i_=l`
  --spacing: var(--mush-spacing, 10px);

  /* Title */
  --title-padding: var(--mush-title-padding, 24px 12px 8px);
  --title-spacing: var(--mush-title-spacing, 8px);
  --title-font-size: var(--mush-title-font-size, 24px);
  --title-font-weight: var(--mush-title-font-weight, normal);
  --title-line-height: var(--mush-title-line-height, 32px);
  --title-color: var(--mush-title-color, var(--primary-text-color));
  --title-letter-spacing: var(--mush-title-letter-spacing, -0.288px);
  --subtitle-font-size: var(--mush-subtitle-font-size, 16px);
  --subtitle-font-weight: var(--mush-subtitle-font-weight, normal);
  --subtitle-line-height: var(--mush-subtitle-line-height, 24px);
  --subtitle-color: var(--mush-subtitle-color, var(--secondary-text-color));
  --subtitle-letter-spacing: var(--mush-subtitle-letter-spacing, 0px);

  /* Card */
  --card-primary-font-size: var(--mush-card-primary-font-size, 14px);
  --card-secondary-font-size: var(--mush-card-secondary-font-size, 12px);
  --card-primary-font-weight: var(--mush-card-primary-font-weight, 500);
  --card-secondary-font-weight: var(--mush-card-secondary-font-weight, 400);
  --card-primary-line-height: var(--mush-card-primary-line-height, 20px);
  --card-secondary-line-height: var(--mush-card-secondary-line-height, 16px);
  --card-primary-color: var(
    --mush-card-primary-color,
    var(--primary-text-color)
  );
  --card-secondary-color: var(
    --mush-card-secondary-color,
    var(--primary-text-color)
  );
  --card-primary-letter-spacing: var(--mush-card-primary-letter-spacing, 0.1px);
  --card-secondary-letter-spacing: var(
    --mush-card-secondary-letter-spacing,
    0.4px
  );

  /* Chips */
  --chip-spacing: var(--mush-chip-spacing, 8px);
  --chip-padding: var(--mush-chip-padding, 0 0.25em);
  --chip-height: var(--mush-chip-height, 36px);
  --chip-border-radius: var(--mush-chip-border-radius, 19px);
  --chip-border-width: var(
    --mush-chip-border-width,
    var(--ha-card-border-width, 1px)
  );
  --chip-border-color: var(
    --mush-chip-border-color,
    var(--ha-card-border-color, var(--divider-color))
  );
  --chip-box-shadow: var(
    --mush-chip-box-shadow,
    var(--ha-card-box-shadow, "none")
  );
  --chip-font-size: var(--mush-chip-font-size, 0.3em);
  --chip-font-weight: var(--mush-chip-font-weight, bold);
  --chip-icon-size: var(--mush-chip-icon-size, 0.5em);
  --chip-avatar-padding: var(--mush-chip-avatar-padding, 0.1em);
  --chip-avatar-border-radius: var(--mush-chip-avatar-border-radius, 50%);
  --chip-background: var(
    --mush-chip-background,
    var(--ha-card-background, var(--card-background-color, white))
  );
  /* Controls */
  --control-border-radius: var(--mush-control-border-radius, 12px);
  --control-height: var(--mush-control-height, 42px);
  --control-button-ratio: var(--mush-control-button-ratio, 1);
  --control-icon-size: var(--mush-control-icon-size, 0.5em);
  --control-spacing: var(--mush-control-spacing, 12px);

  /* Slider */
  --slider-threshold: var(--mush-slider-threshold);

  /* Input Number */
  --input-number-debounce: var(--mush-input-number-debounce);

  /* Layout */
  --layout-align: var(--mush-layout-align, center);

  /* Badge */
  --badge-size: var(--mush-badge-size, 16px);
  --badge-icon-size: var(--mush-badge-icon-size, 0.75em);
  --badge-border-radius: var(--mush-badge-border-radius, 50%);

  /* Icon */
  --icon-border-radius: var(--mush-icon-border-radius, 50%);
  --icon-size: var(--mush-icon-size, 36px);
  --icon-symbol-size: var(--mush-icon-symbol-size, 0.667em);
`,a_=l`
  /* RGB */
  /* Standard colors */
  --rgb-red: var(--mush-rgb-red, var(--default-red));
  --rgb-pink: var(--mush-rgb-pink, var(--default-pink));
  --rgb-purple: var(--mush-rgb-purple, var(--default-purple));
  --rgb-deep-purple: var(--mush-rgb-deep-purple, var(--default-deep-purple));
  --rgb-indigo: var(--mush-rgb-indigo, var(--default-indigo));
  --rgb-blue: var(--mush-rgb-blue, var(--default-blue));
  --rgb-light-blue: var(--mush-rgb-light-blue, var(--default-light-blue));
  --rgb-cyan: var(--mush-rgb-cyan, var(--default-cyan));
  --rgb-teal: var(--mush-rgb-teal, var(--default-teal));
  --rgb-green: var(--mush-rgb-green, var(--default-green));
  --rgb-light-green: var(--mush-rgb-light-green, var(--default-light-green));
  --rgb-lime: var(--mush-rgb-lime, var(--default-lime));
  --rgb-yellow: var(--mush-rgb-yellow, var(--default-yellow));
  --rgb-amber: var(--mush-rgb-amber, var(--default-amber));
  --rgb-orange: var(--mush-rgb-orange, var(--default-orange));
  --rgb-deep-orange: var(--mush-rgb-deep-orange, var(--default-deep-orange));
  --rgb-brown: var(--mush-rgb-brown, var(--default-brown));
  --rgb-light-grey: var(--mush-rgb-light-grey, var(--default-light-grey));
  --rgb-grey: var(--mush-rgb-grey, var(--default-grey));
  --rgb-dark-grey: var(--mush-rgb-dark-grey, var(--default-dark-grey));
  --rgb-blue-grey: var(--mush-rgb-blue-grey, var(--default-blue-grey));
  --rgb-black: var(--mush-rgb-black, var(--default-black));
  --rgb-white: var(--mush-rgb-white, var(--default-white));
  --rgb-disabled: var(--mush-rgb-disabled, var(--default-disabled));

  /* Action colors */
  --rgb-info: var(--mush-rgb-info, var(--rgb-blue));
  --rgb-success: var(--mush-rgb-success, var(--rgb-green));
  --rgb-warning: var(--mush-rgb-warning, var(--rgb-orange));
  --rgb-danger: var(--mush-rgb-danger, var(--rgb-red));

  /* State colors */
  --rgb-state-vacuum: var(--mush-rgb-state-vacuum, var(--rgb-teal));
  --rgb-state-fan: var(--mush-rgb-state-fan, var(--rgb-green));
  --rgb-state-light: var(--mush-rgb-state-light, var(--rgb-orange));
  --rgb-state-entity: var(--mush-rgb-state-entity, var(--rgb-blue));
  --rgb-state-media-player: var(
    --mush-rgb-state-media-player,
    var(--rgb-indigo)
  );
  --rgb-state-lock: var(--mush-rgb-state-lock, var(--rgb-blue));
  --rgb-state-number: var(--mush-rgb-state-number, var(--rgb-blue));
  --rgb-state-humidifier: var(--mush-rgb-state-humidifier, var(--rgb-purple));

  /* State alarm colors */
  --rgb-state-alarm-disarmed: var(
    --mush-rgb-state-alarm-disarmed,
    var(--rgb-info)
  );
  --rgb-state-alarm-armed: var(
    --mush-rgb-state-alarm-armed,
    var(--rgb-success)
  );
  --rgb-state-alarm-triggered: var(
    --mush-rgb-state-alarm-triggered,
    var(--rgb-danger)
  );

  /* State person colors */
  --rgb-state-person-home: var(
    --mush-rgb-state-person-home,
    var(--rgb-success)
  );
  --rgb-state-person-not-home: var(
    --mush-rgb-state-person-not-home,
    var(--rgb-danger)
  );
  --rgb-state-person-zone: var(--mush-rgb-state-person-zone, var(--rgb-info));
  --rgb-state-person-unknown: var(
    --mush-rgb-state-person-unknown,
    var(--rgb-grey)
  );

  /* State update colors */
  --rgb-state-update-on: var(--mush-rgb-state-update-on, var(--rgb-orange));
  --rgb-state-update-off: var(--mush-rgb-update-off, var(--rgb-green));
  --rgb-state-update-installing: var(
    --mush-rgb-update-installing,
    var(--rgb-blue)
  );

  /* State lock colors */
  --rgb-state-lock-locked: var(--mush-rgb-state-lock-locked, var(--rgb-green));
  --rgb-state-lock-unlocked: var(
    --mush-rgb-state-lock-unlocked,
    var(--rgb-red)
  );
  --rgb-state-lock-pending: var(
    --mush-rgb-state-lock-pending,
    var(--rgb-orange)
  );

  /* State cover colors */
  --rgb-state-cover-open: var(--mush-rgb-state-cover-open, var(--rgb-blue));
  --rgb-state-cover-closed: var(
    --mush-rgb-state-cover-closed,
    var(--rgb-disabled)
  );

  /* State climate colors */
  --rgb-state-climate-auto: var(
    --mush-rgb-state-climate-auto,
    var(--rgb-green)
  );
  --rgb-state-climate-cool: var(--mush-rgb-state-climate-cool, var(--rgb-blue));
  --rgb-state-climate-dry: var(--mush-rgb-state-climate-dry, var(--rgb-orange));
  --rgb-state-climate-fan-only: var(
    --mush-rgb-state-climate-fan-only,
    var(--rgb-teal)
  );
  --rgb-state-climate-heat: var(
    --mush-rgb-state-climate-heat,
    var(--rgb-deep-orange)
  );
  --rgb-state-climate-heat-cool: var(
    --mush-rgb-state-climate-heat-cool,
    var(--rgb-green)
  );
  --rgb-state-climate-idle: var(
    --mush-rgb-state-climate-idle,
    var(--rgb-disabled)
  );
  --rgb-state-climate-off: var(
    --mush-rgb-state-climate-off,
    var(--rgb-disabled)
  );
`});function c_(t){return!!t&&t.themes.darkMode}var u_,d_,h_,p_=kt(()=>{Vt(),Oe(),ou(),vc(),gc(),s_(),l_(),ic(),r_=class extends Nt{updated(t){if(super.updated(t),t.has("hass")&&this.hass){const e=c_(t.get("hass")),o=c_(this.hass);e!==o&&this.toggleAttribute("dark-mode",o)}}static get styles(){return[dc,l`
        :host {
          ${If}
        }
        :host([dark-mode]) {
          ${Pf}
        }
        :host {
          ${a_}
          ${i_}
        }
      `]}},oc([Kt({attribute:!1})],r_.prototype,"hass",void 0)});function m_(t,e,o,n,i){switch(t){case"name":return e;case"state":const t=n.entity_id.split(".")[0];return"timestamp"!==n.attributes.device_class&&!u_.includes(t)||!qo(n)||function(t){return t.state===Vo}(n)?o:J`
          <ha-relative-time
            .hass=${i}
            .datetime=${n.state}
            capitalize
          ></ha-relative-time>
        `;case"last-changed":return J`
        <ha-relative-time
          .hass=${i}
          .datetime=${n.last_changed}
          capitalize
        ></ha-relative-time>
      `;case"last-updated":return J`
        <ha-relative-time
          .hass=${i}
          .datetime=${n.last_updated}
          capitalize
        ></ha-relative-time>
      `;case"none":return}}function f_(t,e){return"entity-picture"===e?Wo(t):void 0}var __=kt(()=>{Vt(),u_=["button","input_button","scene"],d_=["name","state","last-changed","last-updated","none"],h_=["icon","entity-picture","none"]});Vt(),Oe(),He(),pi(),ac(),_c(),ou(),vc(),yc(),bc(),p_(),__(),ic(),oe();var g_=class extends r_{constructor(...t){super(...t),this._translations=new Ds(this)}get _stateObj(){if(!this._config||!this.hass||!this._config.entity)return;const t=this._config.entity;return this.hass.states[t]}get hasControls(){return!1}setConfig(t){this._config=ee({tap_action:{action:"more-info"},hold_action:{action:"more-info"}},t)}getCardSize(){var t;let e=1;if(!this._config)return e;const o=wc(this._config);return"vertical"===o.layout&&(e+=1),"horizontal"===(null==o?void 0:o.layout)||!this.hasControls||"collapsible_controls"in this._config&&(null===(t=this._config)||void 0===t?void 0:t.collapsible_controls)||(e+=1),e}getLayoutOptions(){if(!this._config)return{grid_columns:2,grid_rows:1};const t={grid_columns:2,grid_rows:0},e=wc(this._config),o="collapsible_controls"in this._config&&Boolean(this._config.collapsible_controls),n="none"!==e.primary_info||"none"!==e.secondary_info,i="none"!==e.icon_type,a=this._stateObj&&Go(this._stateObj),r=this.hasControls&&(!o||a);return"vertical"===e.layout&&(i&&(t.grid_rows+=1),n&&(t.grid_rows+=1),r&&(t.grid_rows+=1)),"horizontal"===e.layout&&(t.grid_rows=1,t.grid_columns=4),"default"===e.layout&&((n||i)&&(t.grid_rows+=1),r&&(t.grid_rows+=1)),r||n||(t.grid_columns=1,t.grid_rows=1),t.grid_rows=Math.max(t.grid_rows,1),t}getGridOptions(){if(!this._config)return{columns:6,rows:1};const t={min_rows:1,min_columns:4,columns:6,rows:0},e=wc(this._config),o="collapsible_controls"in this._config&&Boolean(this._config.collapsible_controls),n="none"!==e.primary_info||"none"!==e.secondary_info,i="none"!==e.icon_type,a=this._stateObj&&Go(this._stateObj),r=this.hasControls&&(!o||a);return"vertical"===e.layout&&(i&&(t.rows+=1),n&&(t.rows+=1),r&&(t.rows+=1),t.min_columns=2),"horizontal"===e.layout&&(t.rows=1,t.columns=12),"default"===e.layout&&((n||i)&&(t.rows+=1),r&&(t.rows+=1)),r||n||(t.columns=3,t.rows=1,t.min_columns=2),t.rows=Math.max(t.rows,1),t.min_rows=t.rows,t}renderPicture(t){return J`
      <mushroom-shape-avatar
        slot="icon"
        .picture_url=${this.hass.hassUrl(t)}
      ></mushroom-shape-avatar>
    `}renderNotFound(t){const e=wc(t),o=Mo(this.hass),n=this._translations.localize;return J`
      <ha-card
        class=${he({"fill-container":e.fill_container})}
      >
        <mushroom-card .appearance=${e} ?rtl=${o}>
          <mushroom-state-item ?rtl=${o} .appearance=${e} disabled>
            <mushroom-shape-icon slot="icon" disabled>
              <ha-icon icon="mdi:help"></ha-icon>
            </mushroom-shape-icon>
            <mushroom-badge-icon
              slot="badge"
              class="not-found"
              icon="mdi:exclamation-thick"
            ></mushroom-badge-icon>
            <mushroom-state-info
              slot="info"
              .primary=${t.entity}
              .secondary=${n("card.not_found")}
            ></mushroom-state-info>
          </mushroom-state-item>
        </mushroom-card>
      </ha-card>
    `}renderIcon(t,e){return J`
      <mushroom-shape-icon slot="icon" .disabled=${!Go(t)}>
        <ha-state-icon
          .hass=${this.hass}
          .stateObj=${t}
          .icon=${e}
        ></ha-state-icon
      ></mushroom-shape-icon>
    `}renderBadge(t){return qo(t)?et:J`
          <mushroom-badge-icon
            class="unavailable"
            slot="badge"
            icon="mdi:help"
          ></mushroom-badge-icon>
        `}renderStateInfo(t,e,o,n){const i=this.hass.formatEntityState(t),a=null!=n?n:i;return J`
      <mushroom-state-info
        slot="info"
        .primary=${m_(e.primary_info,o,a,t,this.hass)}
        .secondary=${m_(e.secondary_info,o,a,t,this.hass)}
      ></mushroom-state-info>
    `}};oc([ne()],g_.prototype,"_config",void 0),oc([Kt({reflect:!0,type:String})],g_.prototype,"layout",void 0),Vt();var v_=l`
  ha-card {
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    justify-content: var(--layout-align);
    height: auto;
    display: flex;
    flex-direction: column;
  }
  ha-card.fill-container {
    height: 100%;
  }
  :host([layout="grid"]) ha-card {
    height: 100%;
  }
  .actions {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: flex-start;
    overflow-x: auto;
    overflow-y: hidden;
    scrollbar-width: none; /* Firefox */
    -ms-overflow-style: none; /* IE 10+ */
    padding: var(--control-spacing);
    padding-top: 0;
    box-sizing: border-box;
    gap: var(--control-spacing);
  }
  .actions::-webkit-scrollbar {
    background: transparent; /* Chrome/Safari/Webkit */
    height: 0px;
  }
  .unavailable {
    --main-color: rgb(var(--rgb-warning));
  }
  .not-found {
    --main-color: rgb(var(--rgb-danger));
  }
  mushroom-state-item[disabled] {
    cursor: initial;
  }
`;function y_(t,e,o){return t.formatEntityName(e,o)}function b_(t){const o=window;o.customCards=o.customCards||[];const n=t.type.replace("-card","").replace("mushroom-","");o.customCards.push(ee(ee({},t),{},{preview:!0,documentationURL:`${e.url}/blob/main/docs/cards/${n}.md`}))}var w_,k_,C_,$_,E_,x_,A_,S_,T_=kt(()=>{oe()}),z_=kt(()=>{w_="mushroom"}),M_=kt(()=>{z_(),C_=`${k_=`${w_}-alarm-control-panel-card`}-editor`,$_=["alarm_control_panel"],E_={disarmed:"var(--rgb-state-alarm-disarmed)",armed:"var(--rgb-state-alarm-armed)",triggered:"var(--rgb-state-alarm-triggered)",unavailable:"var(--rgb-warning)"},x_="var(--rgb-grey)"});function I_(t){var e;return null!==(e=E_[t.split("_")[0]])&&void 0!==e?e:x_}function P_(t){return["arming","triggered","pending",Uo].indexOf(t)>=0}T_(),pi(),M_();var j_,N_,O_,B_,D_=kt(()=>{So(),pi(),A_=ko({tap_action:Co(ni),hold_action:Co(ni),double_tap_action:Co(ni)}),S_=t=>[{name:"tap_action",selector:{ui_action:{actions:t}}},{name:"hold_action",selector:{ui_action:{actions:t}}},{name:"double_tap_action",selector:{ui_action:{actions:t}}}]}),H_=kt(()=>{So(),j_=["default","horizontal","vertical"],N_=xo([bo("horizontal"),bo("vertical"),bo("default")])});function L_(){return[{type:"grid",name:"",schema:[{name:"layout",selector:{select:{options:[...j_],mode:"dropdown",translation_key:"layout"}}},{name:"fill_container",selector:{boolean:{}}}]},{type:"grid",name:"",schema:[{name:"primary_info",selector:{select:{options:[...d_],mode:"dropdown",translation_key:"info"}}},{name:"secondary_info",selector:{select:{options:[...d_],mode:"dropdown",translation_key:"info"}}},{name:"icon_type",selector:{select:{options:[...h_],mode:"dropdown",translation_key:"icon_type"}}}]}]}var R_,U_,V_,F_,K_,G_,q_,Y_,W_,X_,Z_,J_,Q_=kt(()=>{So(),__(),H_(),O_=ko({layout:Co(N_),fill_container:Co(vo()),primary_info:Co(yo(d_)),secondary_info:Co(yo(d_)),icon_type:Co(yo(h_))}),B_=["start","center","end","justify"]}),tg=kt(()=>{Nn(),ec(),R_="card.generic",U_=class extends Ds{constructor(t,e){super(t),this._type=e,this._form=vn(t=>{const e=this._type?[this._type,R_]:[R_],o=o=>tc(e.map(t=>`editor.${t}.${o}`),t);return{computeLabel:t=>{var e,n,i,a;return"expandable"===t.type?null!==(a=o(`sections.${t.name}.name`))&&void 0!==a?a:"":null!==(e=null!==(n=o(`data.${t.name}`))&&void 0!==n?n:null===(i=this._host.hass)||void 0===i?void 0:i.localize(`ui.panel.lovelace.editor.card.generic.${t.name}`))&&void 0!==e?e:""},computeHelper:t=>"expandable"===t.type?o(`sections.${t.name}.description`):o(`data_description.${t.name}`),localizeValue:t=>{var e;return null!==(e=o(`selector.${t}`))&&void 0!==e?e:""}}})}get computeLabel(){return this._form(this.language).computeLabel}get computeHelper(){return this._form(this.language).computeHelper}get localizeValue(){return this._form(this.language).localizeValue}}}),eg=kt(()=>{V_={name:"name",selector:{entity_name:{}},context:{entity:"entity"}}}),og=kt(()=>{So(),F_=xo([ko({type:yo(["entity","device","area","floor"])}),ko({type:bo("text"),text:$o()})]),K_=xo([$o(),F_,go(F_)]),G_=ko({entity:Co($o()),name:Co(K_),icon:Co($o())})}),ng=kt(()=>{So(),q_=ko({index:Co(wo()),view_index:Co(wo()),view_layout:_o(),type:$o(),layout_options:_o(),grid_options:_o(),visibility:_o()})}),ig=kt(()=>{So(),D_(),Q_(),og(),ng(),Y_=po(q_,po(G_,O_,A_),ko({states:Co(go())}))}),ag=/* @__PURE__ */$t({SwitchCardEditor:()=>J_}),rg=kt(()=>{Vt(),Oe(),So(),pi(),D_(),Q_(),p_(),tg(),eg(),ig(),M_(),ic(),W_=["more-info","navigate","url","perform-action","assist","none"],X_=["armed_home","armed_away","armed_night","armed_vacation","armed_custom_bypass"],Z_=[{name:"entity",selector:{entity:{domain:$_}}},V_,{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},...L_(),{name:"states",selector:{select:{mode:"list",multiple:!0,options:X_,translation_key:"states"}}},...S_(W_)],J_=class extends r_{constructor(...t){super(...t),this._translations=new U_(this,"card.alarm-control-panel")}setConfig(t){uo(t,Y_),this._config=t}render(){return this.hass&&this._config?J`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${Z_}
        .computeLabel=${this._translations.computeLabel}
        .localizeValue=${this._translations.localizeValue}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `:et}_valueChanged(t){ge(this,"config-changed",{config:t.detail.value})}},oc([ne()],J_.prototype,"_config",void 0),J_=oc([Bt(C_)],J_)});Vt(),Oe(),He(),pi(),ec(),ac(),_c(),vc(),yc(),bc(),__(),M_(),ic(),b_({type:k_,name:"Mushroom Alarm Control Panel Card",description:"Card for alarm control panel"});var sg=class extends g_{static async getConfigElement(){return await Promise.all([Promise.resolve().then(()=>(rg(),ag)),Jl()]),document.createElement(C_)}static async getStubConfig(t){const e=Object.keys(t.states).filter(t=>$_.includes(t.split(".")[0]));return{type:`custom:${k_}`,entity:e[0],states:["armed_home","armed_away"]}}get hasControls(){var t;return Boolean(null===(t=this._config)||void 0===t||null===(t=t.states)||void 0===t?void 0:t.length)}_onTap(t,e){t.stopPropagation(),(async(t,e,o,n)=>{const{service:i}=yi[n];let a;if("disarmed"!==n&&o.attributes.code_arm_required||"disarmed"===n&&o.attributes.code_format){var r;const i=await((t,e)=>t.callWS({type:"config/entity_registry/get",entity_id:e}))(e,o.entity_id).catch(()=>{});if(!(null==i||null===(r=i.options)||void 0===r||null===(r=r.alarm_control_panel)||void 0===r?void 0:r.default_code)){const i="disarmed"===n,r=await(await window.loadCardHelpers()).showEnterCodeDialog(t,{codeFormat:o.attributes.code_format,title:e.localize("ui.card.alarm_control_panel."+(i?"disarm":"arm")),submitText:e.localize("ui.card.alarm_control_panel."+(i?"disarm":"arm"))});if(null==r)throw new Error("Code dialog closed");a=r}}await e.callService("alarm_control_panel",i,{entity_id:o.entity_id,code:a})})(this,this.hass,this._stateObj,e)}_handleAction(t){jn(this,this.hass,this._config,t.detail.action)}render(){if(!this.hass||!this._config||!this._config.entity)return et;const t=this._stateObj;if(!t)return this.renderNotFound(this._config);const e=y_(this.hass,t,this._config.name),o=this._config.icon,n=wc(this._config),i=f_(t,n.icon_type),a=this._config.states&&this._config.states.length>0?function(t){return"disarmed"===t.state}(t)?this._config.states.map(t=>({mode:t})):[{mode:"disarmed"}]:[],r=function(t){return Uo!==t.state}(t),s=Mo(this.hass);return J`
      <ha-card
        class=${he({"fill-container":n.fill_container})}
      >
        <mushroom-card .appearance=${n} ?rtl=${s}>
          <mushroom-state-item
            ?rtl=${s}
            .appearance=${n}
            @action=${this._handleAction}
            .actionHandler=${Pn({hasHold:qn(this._config.hold_action),hasDoubleClick:qn(this._config.double_tap_action)})}
          >
            ${i?this.renderPicture(i):this.renderIcon(t,o)}
            ${this.renderBadge(t)}
            ${this.renderStateInfo(t,n,e)};
          </mushroom-state-item>
          ${a.length>0?J`
                <div class="actions">
                  <mushroom-button-group
                    .fill="${"horizontal"!==n.layout}"
                    ?rtl=${s}
                  >
                    ${a.map(t=>J`
                        <mushroom-button
                          @click=${e=>this._onTap(e,t.mode)}
                          .disabled=${!r}
                        >
                          <ha-icon .icon=${yi[t.mode].icon}>
                          </ha-icon>
                        </mushroom-button>
                      `)}
                  </mushroom-button-group>
                </div>
              `:et}
        </mushroom-card>
      </ha-card>
    `}renderIcon(t,e){const o=I_(t.state),n=P_(t.state);return J`
      <mushroom-shape-icon
        slot="icon"
        style=${fe({"--icon-color":`rgb(${o})`,"--shape-color":`rgba(${o}, 0.2)`})}
        class=${he({pulse:n})}
      >
        <ha-state-icon
          .hass=${this.hass}
          .stateObj=${t}
          .icon=${e}
        ></ha-state-icon>
      </mushroom-shape-icon>
    `}static get styles(){return[super.styles,v_,l`
        mushroom-state-item {
          cursor: pointer;
        }
        mushroom-shape-icon.pulse {
          --shape-animation: 1s ease 0s infinite normal none running pulse;
        }
      `]}};sg=oc([Bt(k_)],sg),Vt(),Oe(),gc(),ic();var lg,cg=class extends Nt{constructor(...t){super(...t),this.icon="",this.label="",this.avatar="",this.avatarOnly=!1}render(){return J`
      <ha-card>
        ${this.avatar?J` <img class="avatar" src=${this.avatar} /> `:et}
        ${this.avatarOnly?et:J`
              <div class="content">
                <slot></slot>
              </div>
            `}
      </ha-card>
    `}static get styles(){return[dc,l`
        :host {
          --icon-color: var(--primary-text-color);
          --text-color: var(--primary-text-color);
        }
        ha-card {
          box-sizing: border-box;
          height: var(--chip-height);
          min-width: var(--chip-height);
          font-size: var(--chip-height);
          width: auto;
          border-radius: var(--chip-border-radius);
          display: flex;
          flex-direction: row;
          align-items: center;
          background: var(--chip-background);
          border-width: var(--chip-border-width);
          border-color: var(--chip-border-color);
          box-shadow: var(--chip-box-shadow);
          box-sizing: content-box;
        }
        .avatar {
          --avatar-size: calc(
            var(--chip-height) - 2 * var(--chip-avatar-padding)
          );
          border-radius: var(--chip-avatar-border-radius);
          height: var(--avatar-size);
          width: var(--avatar-size);
          margin-left: var(--chip-avatar-padding);
          box-sizing: border-box;
          object-fit: cover;
        }
        :host([rtl]) .avatar {
          margin-left: initial;
          margin-right: var(--chip-avatar-padding);
        }
        .content {
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: center;
          height: 100%;
          padding: var(--chip-padding);
          line-height: 0;
        }
        ::slotted(ha-icon),
        ::slotted(ha-state-icon) {
          display: flex;
          line-height: 0;
          --mdc-icon-size: var(--chip-icon-size);
          color: var(--icon-color);
        }
        ::slotted(svg) {
          width: var(--chip-icon-size);
          height: var(--chip-icon-size);
          display: flex;
        }
        ::slotted(span) {
          font-weight: var(--chip-font-weight);
          font-size: var(--chip-font-size);
          line-height: 1;
          color: var(--text-color);
        }
        ::slotted(*:not(:last-child)) {
          margin-right: 0.15em;
        }
        :host([rtl]) ::slotted(*:not(:last-child)) {
          margin-right: initial;
          margin-left: 0.15em;
        }
      `]}};function ug(t){return`${w_}-${t}-chip`}function dg(t){return`${w_}-${t}-chip-editor`}oc([Kt()],cg.prototype,"icon",void 0),oc([Kt()],cg.prototype,"label",void 0),oc([Kt()],cg.prototype,"avatar",void 0),oc([Kt()],cg.prototype,"avatarOnly",void 0),cg=oc([Bt("mushroom-chip")],cg);var hg,pg,mg=kt(()=>{z_(),lg=t=>{try{const e=ug(t.type);if(customElements.get(e)){const o=document.createElement(e,t);return o.setConfig(t),o}const o=document.createElement(e);return customElements.whenDefined(e).then(()=>{try{customElements.upgrade(o),o.setConfig(t)}catch(e){}}),o}catch(e){return void console.error(e)}}}),fg=/* @__PURE__ */$t({EntityChipEditor:()=>pg}),_g=kt(()=>{Vt(),Oe(),pi(),D_(),tg(),eg(),__(),mg(),ic(),hg=[{name:"entity",selector:{entity:{}}},V_,{name:"content_info",selector:{select:{options:d_,mode:"dropdown",translation_key:"info"}}},{type:"grid",name:"",schema:[{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},{name:"icon_color",selector:{ui_color:{}}}]},{name:"use_entity_picture",selector:{boolean:{}}},...S_()],pg=class extends Nt{constructor(...t){super(...t),this._translations=new U_(this)}setConfig(t){this._config=t}render(){return this.hass&&this._config?J`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${hg}
        .computeLabel=${this._translations.computeLabel}
        .localizeValue=${this._translations.localizeValue}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `:et}_valueChanged(t){ge(this,"config-changed",{config:t.detail.value})}},oc([Kt({attribute:!1})],pg.prototype,"hass",void 0),oc([ne()],pg.prototype,"_config",void 0),pg=oc([Bt(dg("entity"))],pg)});Vt(),Oe(),He(),Re(),pi(),s_(),__(),mg(),ic();var gg,vg,yg,bg,wg,kg,Cg,$g=class extends Nt{static async getConfigElement(){return await Promise.resolve().then(()=>(_g(),fg)),document.createElement(dg("entity"))}static async getStubConfig(t){return{type:"entity",entity:Object.keys(t.states)[0]}}setConfig(t){this._config=t}_handleAction(t){jn(this,this.hass,this._config,t.detail.action)}render(){var t;if(!this.hass||!this._config||!this._config.entity)return et;const e=this._config.entity,o=this.hass.states[e];if(!o)return et;const n=y_(this.hass,o,this._config.name),i=this._config.icon,a=this._config.icon_color,r=this._config.use_entity_picture?Wo(o):void 0,s=this.hass.formatEntityState(o),l=Go(o),c=m_(null!==(t=this._config.content_info)&&void 0!==t?t:"state",n,s,o,this.hass);return J`
      <mushroom-chip
        ?rtl=${Mo(this.hass)}
        @action=${this._handleAction}
        .actionHandler=${Pn({hasHold:qn(this._config.hold_action),hasDoubleClick:qn(this._config.double_tap_action)})}
        .avatar=${r?this.hass.hassUrl(r):void 0}
        .avatarOnly=${r&&!c}
      >
        ${r?et:this.renderIcon(o,i,a,l)}
        ${c?J`<span>${c}</span>`:et}
      </mushroom-chip>
    `}renderIcon(t,e,o,n){const i={};return o&&(i["--color"]=`rgb(${n_(o)})`),J`
      <ha-state-icon
        .hass=${this.hass}
        .stateObj=${t}
        .icon=${e}
        style=${fe(i)}
        class=${he({active:n})}
      ></ha-state-icon>
    `}static get styles(){return l`
      mushroom-chip {
        cursor: pointer;
      }
      ha-state-icon.active {
        color: var(--color);
      }
    `}};oc([Kt({attribute:!1})],$g.prototype,"hass",void 0),oc([ne()],$g.prototype,"_config",void 0),$g=oc([Bt(ug("entity"))],$g);var Eg,xg,Ag=kt(()=>{Vt(),gg=new Set(["partlycloudy","cloudy","fog","windy","windy-variant","hail","rainy","snowy","snowy-rainy","pouring","lightning","lightning-rainy"]),vg=new Set(["hail","rainy","pouring"]),yg=new Set(["windy","windy-variant"]),bg=new Set(["snowy","snowy-rainy"]),wg=new Set(["lightning","lightning-rainy"]),kg=l`
  .rain {
    fill: var(--weather-icon-rain-color, #30b3ff);
  }
  .sun {
    fill: var(--weather-icon-sun-color, #fdd93c);
  }
  .moon {
    fill: var(--weather-icon-moon-color, #fcf497);
  }
  .cloud-back {
    fill: var(--weather-icon-cloud-back-color, #d4d4d4);
  }
  .cloud-front {
    fill: var(--weather-icon-cloud-front-color, #f9f9f9);
  }
`,Cg=(t,e)=>Q`
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 17 17"
  >
  ${"sunny"===t?Q`
          <path
            class="sun"
            d="m 14.39303,8.4033507 c 0,3.3114723 -2.684145,5.9956173 -5.9956169,5.9956173 -3.3114716,0 -5.9956168,-2.684145 -5.9956168,-5.9956173 0,-3.311471 2.6841452,-5.995617 5.9956168,-5.995617 3.3114719,0 5.9956169,2.684146 5.9956169,5.995617"
          />
        `:""}
  ${"clear-night"===t?Q`
          <path
            class="moon"
            d="m 13.502891,11.382935 c -1.011285,1.859223 -2.976664,3.121381 -5.2405751,3.121381 -3.289929,0 -5.953329,-2.663833 -5.953329,-5.9537625 0,-2.263911 1.261724,-4.228856 3.120948,-5.240575 -0.452782,0.842738 -0.712753,1.806363 -0.712753,2.832381 0,3.289928 2.663833,5.9533275 5.9533291,5.9533275 1.026017,0 1.989641,-0.259969 2.83238,-0.712752"
          />
        `:""}
  ${"partlycloudy"===t&&e?Q`
          <path
            class="moon"
            d="m14.981 4.2112c0 1.9244-1.56 3.4844-3.484 3.4844-1.9244 0-3.4844-1.56-3.4844-3.4844s1.56-3.484 3.4844-3.484c1.924 0 3.484 1.5596 3.484 3.484"
          />
        `:"partlycloudy"===t?Q`
          <path
            class="sun"
            d="m14.981 4.2112c0 1.9244-1.56 3.4844-3.484 3.4844-1.9244 0-3.4844-1.56-3.4844-3.4844s1.56-3.484 3.4844-3.484c1.924 0 3.484 1.5596 3.484 3.484"
          />
        `:""}
  ${gg.has(t)?Q`
          <path
            class="cloud-back"
            d="m3.8863 5.035c-0.54892 0.16898-1.04 0.46637-1.4372 0.8636-0.63077 0.63041-1.0206 1.4933-1.0206 2.455 0 1.9251 1.5589 3.4682 3.4837 3.4682h6.9688c1.9251 0 3.484-1.5981 3.484-3.5232 0-1.9251-1.5589-3.5232-3.484-3.5232h-1.0834c-0.25294-1.6916-1.6986-2.9083-3.4463-2.9083-1.7995 0-3.2805 1.4153-3.465 3.1679"
          />
          <path
            class="cloud-front"
            d="m4.1996 7.6995c-0.33902 0.10407-0.64276 0.28787-0.88794 0.5334-0.39017 0.38982-0.63147 0.92322-0.63147 1.5176 0 1.1896 0.96414 2.1431 2.1537 2.1431h4.3071c1.1896 0 2.153-0.98742 2.153-2.1777 0-1.1896-0.96344-2.1777-2.153-2.1777h-0.66992c-0.15593-1.0449-1.0499-1.7974-2.1297-1.7974-1.112 0-2.0274 0.87524-2.1417 1.9586"
          />
        `:""}
  ${vg.has(t)?Q`
          <path
            class="rain"
            d="m5.2852 14.734c-0.22401 0.24765-0.57115 0.2988-0.77505 0.11395-0.20391-0.1845-0.18732-0.53481 0.036689-0.78281 0.14817-0.16298 0.59126-0.32914 0.87559-0.42369 0.12453-0.04092 0.22684 0.05186 0.19791 0.17956-0.065617 0.2921-0.18732 0.74965-0.33514 0.91299"
          />
          <path
            class="rain"
            d="m11.257 14.163c-0.22437 0.24765-0.57115 0.2988-0.77505 0.11395-0.2039-0.1845-0.18768-0.53481 0.03669-0.78281 0.14817-0.16298 0.59126-0.32914 0.8756-0.42369 0.12453-0.04092 0.22684 0.05186 0.19791 0.17956-0.06562 0.2921-0.18732 0.74965-0.33514 0.91299"
          />
          <path
            class="rain"
            d="m8.432 15.878c-0.15452 0.17039-0.3937 0.20567-0.53446 0.07867-0.14041-0.12735-0.12876-0.36865 0.025753-0.53975 0.10195-0.11218 0.40711-0.22684 0.60325-0.29175 0.085725-0.02858 0.15628 0.03563 0.13652 0.12382-0.045508 0.20108-0.12912 0.51647-0.23107 0.629"
          />
          <path
            class="rain"
            d="m7.9991 14.118c-0.19226 0.21237-0.49001 0.25612-0.66499 0.09737-0.17462-0.15804-0.16051-0.45861 0.03175-0.67098 0.12665-0.14005 0.50729-0.28293 0.75071-0.36336 0.10689-0.03563 0.19473 0.0441 0.17004 0.15346-0.056092 0.25082-0.16051 0.64347-0.28751 0.78352"
          />
        `:""}
  ${"pouring"===t?Q`
          <path
            class="rain"
            d="m10.648 16.448c-0.19226 0.21449-0.49001 0.25894-0.66499 0.09878-0.17498-0.16016-0.16087-0.4639 0.03175-0.67874 0.12665-0.14146 0.50694-0.2854 0.75071-0.36724 0.10689-0.03563 0.19473 0.0448 0.17004 0.15558-0.05645 0.25365-0.16051 0.65017-0.28751 0.79163"
          />
          <path
            class="rain"
            d="m5.9383 16.658c-0.22437 0.25012-0.5715 0.30162-0.77505 0.11501-0.20391-0.18627-0.18768-0.54046 0.036689-0.79093 0.14817-0.1651 0.59126-0.33267 0.87559-0.42827 0.12418-0.04127 0.22648 0.05221 0.19791 0.18168-0.065617 0.29528-0.18732 0.75741-0.33514 0.92251"
          />
        `:""}
  ${yg.has(t)?Q`
          <path
            class="cloud-back"
            d="m 13.59616,15.30968 c 0,0 -0.09137,-0.0071 -0.250472,-0.0187 -0.158045,-0.01235 -0.381353,-0.02893 -0.64382,-0.05715 -0.262466,-0.02716 -0.564444,-0.06385 -0.877358,-0.124531 -0.156986,-0.03034 -0.315383,-0.06844 -0.473781,-0.111478 -0.157691,-0.04551 -0.313266,-0.09842 -0.463902,-0.161219 l -0.267406,-0.0949 c -0.09984,-0.02646 -0.205669,-0.04904 -0.305153,-0.06738 -0.193322,-0.02716 -0.3838218,-0.03316 -0.5640912,-0.02011 -0.3626556,0.02611 -0.6847417,0.119239 -0.94615,0.226483 -0.2617611,0.108656 -0.4642556,0.230364 -0.600075,0.324203 -0.1358195,0.09419 -0.2049639,0.160514 -0.2049639,0.160514 0,0 0.089958,-0.01623 0.24765,-0.04445 0.1559278,-0.02575 0.3764139,-0.06174 0.6367639,-0.08714 0.2596444,-0.02646 0.5591527,-0.0441 0.8678333,-0.02328 0.076905,0.0035 0.1538111,0.01658 0.2321278,0.02293 0.077611,0.01058 0.1534581,0.02893 0.2314221,0.04022 0.07267,0.01834 0.1397,0.03986 0.213078,0.05644 l 0.238125,0.08925 c 0.09207,0.03281 0.183444,0.07055 0.275872,0.09878 0.09243,0.0261 0.185208,0.05327 0.277636,0.07161 0.184856,0.0388 0.367947,0.06174 0.543983,0.0702 0.353131,0.01905 0.678745,-0.01341 0.951442,-0.06456 0.27305,-0.05292 0.494595,-0.123119 0.646642,-0.181681 0.152047,-0.05785 0.234597,-0.104069 0.234597,-0.104069"
          />
          <path
            class="cloud-back"
            d="m 4.7519154,13.905801 c 0,0 0.091369,-0.0032 0.2511778,-0.0092 0.1580444,-0.0064 0.3820583,-0.01446 0.6455833,-0.03281 0.2631722,-0.01729 0.5662083,-0.04269 0.8812389,-0.09137 0.1576916,-0.02434 0.3175,-0.05609 0.4776611,-0.09384 0.1591027,-0.03951 0.3167944,-0.08643 0.4699,-0.14358 l 0.2702277,-0.08467 c 0.1008945,-0.02222 0.2074334,-0.04127 0.3072695,-0.05574 0.1943805,-0.01976 0.3848805,-0.0187 0.5651499,0.0014 0.3608917,0.03951 0.67945,0.144639 0.936625,0.261761 0.2575278,0.118534 0.4554364,0.247297 0.5873754,0.346781 0.132291,0.09913 0.198966,0.168275 0.198966,0.168275 0,0 -0.08925,-0.01976 -0.245886,-0.05397 C 9.9423347,14.087088 9.7232597,14.042988 9.4639681,14.00736 9.2057347,13.97173 8.9072848,13.94245 8.5978986,13.95162 c -0.077258,7.06e-4 -0.1541638,0.01058 -0.2328333,0.01411 -0.077964,0.0078 -0.1545166,0.02328 -0.2331861,0.03175 -0.073025,0.01588 -0.1404055,0.03422 -0.2141361,0.04798 l -0.2420055,0.08008 c -0.093486,0.02963 -0.1859139,0.06421 -0.2794,0.0889 C 7.3028516,14.23666 7.2093653,14.2603 7.116232,14.27512 6.9303181,14.30722 6.7465209,14.3231 6.5697792,14.32486 6.2166487,14.33046 5.8924459,14.28605 5.6218654,14.224318 5.3505793,14.161565 5.1318571,14.082895 4.9822793,14.01869 4.8327015,13.95519 4.7519154,13.905801 4.7519154,13.905801"
          />
        `:""}
  ${bg.has(t)?Q`
          <path
            class="rain"
            d="m 8.4319893,15.348341 c 0,0.257881 -0.209197,0.467079 -0.467078,0.467079 -0.258586,0 -0.46743,-0.209198 -0.46743,-0.467079 0,-0.258233 0.208844,-0.467431 0.46743,-0.467431 0.257881,0 0.467078,0.209198 0.467078,0.467431"
          />
          <path
            class="rain"
            d="m 11.263878,14.358553 c 0,0.364067 -0.295275,0.659694 -0.659695,0.659694 -0.364419,0 -0.6596937,-0.295627 -0.6596937,-0.659694 0,-0.364419 0.2952747,-0.659694 0.6596937,-0.659694 0.36442,0 0.659695,0.295275 0.659695,0.659694"
          />
          <path
            class="rain"
            d="m 5.3252173,13.69847 c 0,0.364419 -0.295275,0.660047 -0.659695,0.660047 -0.364067,0 -0.659694,-0.295628 -0.659694,-0.660047 0,-0.364067 0.295627,-0.659694 0.659694,-0.659694 0.36442,0 0.659695,0.295627 0.659695,0.659694"
          />
        `:""}
  ${wg.has(t)?Q`
          <path
            class="sun"
            d="m 9.9252695,10.935875 -1.6483986,2.341014 1.1170184,0.05929 -1.2169864,2.02141 3.0450261,-2.616159 H 9.8864918 L 10.97937,11.294651 10.700323,10.79794 h -0.508706 l -0.2663475,0.137936"
          />
        `:""}
  </svg>`}),Sg=/* @__PURE__ */$t({WeatherChipEditor:()=>xg}),Tg=kt(()=>{Vt(),Oe(),pi(),D_(),tg(),mg(),ic(),Eg=[{name:"entity",selector:{entity:{domain:["weather"]}}},{type:"grid",name:"",schema:[{name:"show_conditions",selector:{boolean:{}}},{name:"show_temperature",selector:{boolean:{}}}]},...S_(["more-info","navigate","url","perform-action","assist","none"])],xg=class extends Nt{constructor(...t){super(...t),this._translations=new U_(this,"card.weather")}setConfig(t){this._config=t}render(){return this.hass&&this._config?J`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${Eg}
        .computeLabel=${this._translations.computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `:et}_valueChanged(t){ge(this,"config-changed",{config:t.detail.value})}},oc([Kt({attribute:!1})],xg.prototype,"hass",void 0),oc([ne()],xg.prototype,"_config",void 0),xg=oc([Bt(dg("weather"))],xg)});Vt(),Oe(),pi(),mg(),Ag(),ic();var zg=class extends Nt{static async getConfigElement(){return await Promise.resolve().then(()=>(Tg(),Sg)),document.createElement(dg("weather"))}static async getStubConfig(t){return{type:"weather",entity:Object.keys(t.states).filter(t=>"weather"===t.split(".")[0])[0]}}setConfig(t){this._config=t}_handleAction(t){jn(this,this.hass,this._config,t.detail.action)}render(){if(!this.hass||!this._config||!this._config.entity)return et;const t=this._config.entity,e=this.hass.states[t];if(!e)return et;const o=Cg(e.state,!0),n=[];if(this._config.show_conditions){const t=this.hass.formatEntityState(e);n.push(t)}if(this._config.show_temperature){const t=this.hass.formatEntityAttributeValue(e,"temperature");n.push(t)}return J`
      <mushroom-chip
        ?rtl=${Mo(this.hass)}
        @action=${this._handleAction}
        .actionHandler=${Pn({hasHold:qn(this._config.hold_action),hasDoubleClick:qn(this._config.double_tap_action)})}
      >
        ${o}
        ${n.length>0?J`<span>${n.join(" ⸱ ")}</span>`:et}
      </mushroom-chip>
    `}static get styles(){return[kg,l`
        mushroom-chip {
          cursor: pointer;
        }
      `]}};oc([Kt({attribute:!1})],zg.prototype,"hass",void 0),oc([ne()],zg.prototype,"_config",void 0),zg=oc([Bt(ug("weather"))],zg);var Mg,Ig,Pg,jg,Ng,Og,Bg,Dg,Hg,Lg,Rg,Ug,Vg,Fg,Kg,Gg,qg,Yg,Wg,Xg,Zg,Jg,Qg,tv,ev=/* @__PURE__ */$t({BackChipEditor:()=>Ig}),ov=kt(()=>{Vt(),Oe(),pi(),tg(),mg(),nv(),ic(),Mg=[{name:"icon",selector:{icon:{placeholder:Pg}}}],Ig=class extends Nt{constructor(...t){super(...t),this._translations=new U_(this)}setConfig(t){this._config=t}render(){return this.hass&&this._config?J`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${Mg}
        .computeLabel=${this._translations.computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `:et}_valueChanged(t){ge(this,"config-changed",{config:t.detail.value})}},oc([Kt({attribute:!1})],Ig.prototype,"hass",void 0),oc([ne()],Ig.prototype,"_config",void 0),Ig=oc([Bt(dg("back"))],Ig)}),nv=kt(()=>{Vt(),Oe(),pi(),mg(),ic(),Pg="mdi:arrow-left",jg=class extends Nt{static async getConfigElement(){return await Promise.resolve().then(()=>(ov(),ev)),document.createElement(dg("back"))}static async getStubConfig(t){return{type:"back"}}setConfig(t){this._config=t}_handleAction(){window.history.back()}render(){if(!this.hass||!this._config)return et;const t=this._config.icon||"mdi:arrow-left";return J`
      <mushroom-chip
        ?rtl=${Mo(this.hass)}
        @action=${this._handleAction}
        .actionHandler=${Pn()}
      >
        <ha-state-icon .hass=${this.hass} .icon=${t}></ha-state-icon>
      </mushroom-chip>
    `}static get styles(){return l`
      mushroom-chip {
        cursor: pointer;
      }
    `}},oc([Kt({attribute:!1})],jg.prototype,"hass",void 0),oc([ne()],jg.prototype,"_config",void 0),jg=oc([Bt(ug("back"))],jg)}),iv=/* @__PURE__ */$t({EntityChipEditor:()=>Og}),av=kt(()=>{Vt(),Oe(),pi(),D_(),tg(),mg(),rv(),ic(),Ng=[{type:"grid",name:"",schema:[{name:"icon",selector:{icon:{placeholder:Bg}}},{name:"icon_color",selector:{ui_color:{}}}]},...S_(["navigate","url","perform-action","assist","none"])],Og=class extends Nt{constructor(...t){super(...t),this._translations=new U_(this)}setConfig(t){this._config=t}render(){return this.hass&&this._config?J`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${Ng}
        .computeLabel=${this._translations.computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `:et}_valueChanged(t){ge(this,"config-changed",{config:t.detail.value})}},oc([Kt({attribute:!1})],Og.prototype,"hass",void 0),oc([ne()],Og.prototype,"_config",void 0),Og=oc([Bt(dg("action"))],Og)}),rv=kt(()=>{Vt(),Oe(),Re(),pi(),s_(),mg(),ic(),Bg="mdi:flash",Dg=class extends Nt{static async getConfigElement(){return await Promise.resolve().then(()=>(av(),iv)),document.createElement(dg("action"))}static async getStubConfig(t){return{type:"action"}}setConfig(t){this._config=t}_handleAction(t){jn(this,this.hass,this._config,t.detail.action)}render(){if(!this.hass||!this._config)return et;const t=this._config.icon||"mdi:flash",e=this._config.icon_color,o={};return e&&(o["--color"]=`rgb(${n_(e)})`),J`
      <mushroom-chip
        ?rtl=${Mo(this.hass)}
        @action=${this._handleAction}
        .actionHandler=${Pn({hasHold:qn(this._config.hold_action),hasDoubleClick:qn(this._config.double_tap_action)})}
      >
        <ha-state-icon
          .hass=${this.hass}
          .icon=${t}
          style=${fe(o)}
        ></ha-state-icon>
      </mushroom-chip>
    `}static get styles(){return l`
      mushroom-chip {
        cursor: pointer;
      }
      ha-state-icon {
        color: var(--color);
      }
    `}},oc([Kt({attribute:!1})],Dg.prototype,"hass",void 0),oc([ne()],Dg.prototype,"_config",void 0),Dg=oc([Bt(ug("action"))],Dg)}),sv=/* @__PURE__ */$t({MenuChipEditor:()=>Lg}),lv=kt(()=>{Vt(),Oe(),pi(),tg(),mg(),cv(),ic(),Hg=[{name:"icon",selector:{icon:{placeholder:Rg}}}],Lg=class extends Nt{constructor(...t){super(...t),this._translations=new U_(this)}setConfig(t){this._config=t}render(){return this.hass&&this._config?J`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${Hg}
        .computeLabel=${this._translations.computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `:et}_valueChanged(t){ge(this,"config-changed",{config:t.detail.value})}},oc([Kt({attribute:!1})],Lg.prototype,"hass",void 0),oc([ne()],Lg.prototype,"_config",void 0),Lg=oc([Bt(dg("menu"))],Lg)}),cv=kt(()=>{Vt(),Oe(),pi(),mg(),ic(),Rg="mdi:menu",Ug=class extends Nt{static async getConfigElement(){return await Promise.resolve().then(()=>(lv(),sv)),document.createElement(dg("menu"))}static async getStubConfig(t){return{type:"menu"}}setConfig(t){this._config=t}_handleAction(){ge(this,"hass-toggle-menu")}render(){if(!this.hass||!this._config)return et;const t=this._config.icon||"mdi:menu";return J`
      <mushroom-chip
        ?rtl=${Mo(this.hass)}
        @action=${this._handleAction}
        .actionHandler=${Pn()}
      >
        <ha-state-icon .hass=${this.hass} .icon=${t}></ha-state-icon>
      </mushroom-chip>
    `}static get styles(){return l`
      mushroom-chip {
        cursor: pointer;
      }
    `}},oc([Kt({attribute:!1})],Ug.prototype,"hass",void 0),oc([ne()],Ug.prototype,"_config",void 0),Ug=oc([Bt(ug("menu"))],Ug)}),uv=kt(()=>{Vg=/* @__PURE__ */function(t){return t.Command="command",t.Device="device",t.Entity="entity",t}({}),Fg=["action","alarm-control-panel","back","conditional","entity","light","menu","quickbar","spacer","template","weather"]}),dv=/* @__PURE__ */$t({QuickBarChipEditor:()=>Gg}),hv=kt(()=>{Vt(),Oe(),pi(),tg(),mg(),uv(),pv(),ic(),Kg=[{name:"icon",selector:{icon:{placeholder:qg}}},{name:"mode",selector:{select:{options:[{value:Vg.Entity,label:"Entity"},{value:Vg.Device,label:"Device"},{value:Vg.Command,label:"Command"}]}}}],Gg=class extends Nt{constructor(...t){super(...t),this._translations=new U_(this)}setConfig(t){this._config=t}render(){return this.hass&&this._config?J`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${Kg}
        .computeLabel=${this._translations.computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `:et}_valueChanged(t){ge(this,"config-changed",{config:t.detail.value})}},oc([Kt({attribute:!1})],Gg.prototype,"hass",void 0),oc([ne()],Gg.prototype,"_config",void 0),Gg=oc([Bt(dg("quickbar"))],Gg)}),pv=kt(()=>{Vt(),Oe(),pi(),mg(),uv(),ic(),qg="mdi:magnify",Yg=Vg.Entity,Wg=class extends Nt{static async getConfigElement(){return await Promise.resolve().then(()=>(hv(),dv)),document.createElement(dg("quickbar"))}static async getStubConfig(t){return{type:"quickbar"}}setConfig(t){this._config=t}_handleAction(){if(!this.hass||!this._config)return;let t;switch(this._config.mode||Yg){case Vg.Command:t="c";break;case Vg.Device:t="d";break;case Vg.Entity:t="e"}window.dispatchEvent(new CustomEvent("hass-quick-bar-trigger",{detail:{key:t,composedPath:()=>[this],defaultPrevented:!1,preventDefault:()=>{}}}))}render(){if(!this.hass||!this._config)return et;const t=this._config.icon||"mdi:magnify";return J`
      <mushroom-chip
        ?rtl=${Mo(this.hass)}
        @action=${this._handleAction}
        .actionHandler=${Pn()}
      >
        <ha-state-icon .hass=${this.hass} .icon=${t}></ha-state-icon>
      </mushroom-chip>
    `}static get styles(){return l`
      mushroom-chip {
        cursor: pointer;
      }
    `}},oc([Kt({attribute:!1})],Wg.prototype,"hass",void 0),oc([ne()],Wg.prototype,"_config",void 0),Wg=oc([Bt(ug("quickbar"))],Wg)}),mv=/* @__PURE__ */Ct((t,e)=>{!function(o){var n;"object"==typeof t?e.exports=o():"function"==typeof define&&define.amd?define(o):("undefined"!=typeof window?n=window:"undefined"!=typeof global?n=global:"undefined"!=typeof self&&(n=self),n.objectHash=o())}(function(){return function t(e,o,n){function i(r,s){if(!o[r]){if(!e[r]){var l="function"==typeof xt&&xt;if(!s&&l)return l(r,!0);if(a)return a(r,!0);throw new Error("Cannot find module '"+r+"'")}s=o[r]={exports:{}},e[r][0].call(s.exports,function(t){return i(e[r][1][t]||t)},s,s.exports,t,e,o,n)}return o[r].exports}for(var a="function"==typeof xt&&xt,r=0;r<n.length;r++)i(n[r]);return i}({1:[function(t,e,o){(function(n,i,a,r,s,l,c,u,d){var h=t("crypto");function p(t,e){var o;return void 0===(o="passthrough"!==(e=_(t,e)).algorithm?h.createHash(e.algorithm):new y).write&&(o.write=o.update,o.end=o.update),v(e,o).dispatch(t),o.update||o.end(""),o.digest?o.digest("buffer"===e.encoding?void 0:e.encoding):(t=o.read(),"buffer"!==e.encoding?t.toString(e.encoding):t)}(o=e.exports=p).sha1=function(t){return p(t)},o.keys=function(t){return p(t,{excludeValues:!0,algorithm:"sha1",encoding:"hex"})},o.MD5=function(t){return p(t,{algorithm:"md5",encoding:"hex"})},o.keysMD5=function(t){return p(t,{algorithm:"md5",encoding:"hex",excludeValues:!0})};var m=h.getHashes?h.getHashes().slice():["sha1","md5"],f=(m.push("passthrough"),["buffer","hex","binary","base64"]);function _(t,e){var o={};if(o.algorithm=(e=e||{}).algorithm||"sha1",o.encoding=e.encoding||"hex",o.excludeValues=!!e.excludeValues,o.algorithm=o.algorithm.toLowerCase(),o.encoding=o.encoding.toLowerCase(),o.ignoreUnknown=!0===e.ignoreUnknown,o.respectType=!1!==e.respectType,o.respectFunctionNames=!1!==e.respectFunctionNames,o.respectFunctionProperties=!1!==e.respectFunctionProperties,o.unorderedArrays=!0===e.unorderedArrays,o.unorderedSets=!1!==e.unorderedSets,o.unorderedObjects=!1!==e.unorderedObjects,o.replacer=e.replacer||void 0,o.excludeKeys=e.excludeKeys||void 0,void 0===t)throw new Error("Object argument required.");for(var n=0;n<m.length;++n)m[n].toLowerCase()===o.algorithm.toLowerCase()&&(o.algorithm=m[n]);if(-1===m.indexOf(o.algorithm))throw new Error('Algorithm "'+o.algorithm+'"  not supported. supported values: '+m.join(", "));if(-1===f.indexOf(o.encoding)&&"passthrough"!==o.algorithm)throw new Error('Encoding "'+o.encoding+'"  not supported. supported values: '+f.join(", "));return o}function g(t){if("function"==typeof t)return null!=/^function\s+\w*\s*\(\s*\)\s*{\s+\[native code\]\s+}$/i.exec(Function.prototype.toString.call(t))}function v(t,e,o){function n(t){return e.update?e.update(t,"utf8"):e.write(t,"utf8")}return o=o||[],{dispatch:function(e){return this["_"+(null===(e=t.replacer?t.replacer(e):e)?"null":typeof e)](e)},_object:function(e){var i,r=Object.prototype.toString.call(e),s=/\[object (.*)\]/i.exec(r);if(s=(s=s?s[1]:"unknown:["+r+"]").toLowerCase(),0<=(r=o.indexOf(e)))return this.dispatch("[CIRCULAR:"+r+"]");if(o.push(e),void 0!==a&&a.isBuffer&&a.isBuffer(e))return n("buffer:"),n(e);if("object"===s||"function"===s||"asyncfunction"===s)return r=Object.keys(e),t.unorderedObjects&&(r=r.sort()),!1===t.respectType||g(e)||r.splice(0,0,"prototype","__proto__","constructor"),t.excludeKeys&&(r=r.filter(function(e){return!t.excludeKeys(e)})),n("object:"+r.length+":"),i=this,r.forEach(function(o){i.dispatch(o),n(":"),t.excludeValues||i.dispatch(e[o]),n(",")});if(!this["_"+s]){if(t.ignoreUnknown)return n("["+s+"]");throw new Error('Unknown object type "'+s+'"')}this["_"+s](e)},_array:function(e,i){i=void 0!==i?i:!1!==t.unorderedArrays;var a=this;if(n("array:"+e.length+":"),!i||e.length<=1)return e.forEach(function(t){return a.dispatch(t)});var r=[];i=e.map(function(e){var n=new y,i=o.slice();return v(t,n,i).dispatch(e),r=r.concat(i.slice(o.length)),n.read().toString()});return o=o.concat(r),i.sort(),this._array(i,!1)},_date:function(t){return n("date:"+t.toJSON())},_symbol:function(t){return n("symbol:"+t.toString())},_error:function(t){return n("error:"+t.toString())},_boolean:function(t){return n("bool:"+t.toString())},_string:function(t){n("string:"+t.length+":"),n(t.toString())},_function:function(e){n("fn:"),g(e)?this.dispatch("[native]"):this.dispatch(e.toString()),!1!==t.respectFunctionNames&&this.dispatch("function-name:"+String(e.name)),t.respectFunctionProperties&&this._object(e)},_number:function(t){return n("number:"+t.toString())},_xml:function(t){return n("xml:"+t.toString())},_null:function(){return n("Null")},_undefined:function(){return n("Undefined")},_regexp:function(t){return n("regex:"+t.toString())},_uint8array:function(t){return n("uint8array:"),this.dispatch(Array.prototype.slice.call(t))},_uint8clampedarray:function(t){return n("uint8clampedarray:"),this.dispatch(Array.prototype.slice.call(t))},_int8array:function(t){return n("int8array:"),this.dispatch(Array.prototype.slice.call(t))},_uint16array:function(t){return n("uint16array:"),this.dispatch(Array.prototype.slice.call(t))},_int16array:function(t){return n("int16array:"),this.dispatch(Array.prototype.slice.call(t))},_uint32array:function(t){return n("uint32array:"),this.dispatch(Array.prototype.slice.call(t))},_int32array:function(t){return n("int32array:"),this.dispatch(Array.prototype.slice.call(t))},_float32array:function(t){return n("float32array:"),this.dispatch(Array.prototype.slice.call(t))},_float64array:function(t){return n("float64array:"),this.dispatch(Array.prototype.slice.call(t))},_arraybuffer:function(t){return n("arraybuffer:"),this.dispatch(new Uint8Array(t))},_url:function(t){return n("url:"+t.toString())},_map:function(e){return n("map:"),e=Array.from(e),this._array(e,!1!==t.unorderedSets)},_set:function(e){return n("set:"),e=Array.from(e),this._array(e,!1!==t.unorderedSets)},_file:function(t){return n("file:"),this.dispatch([t.name,t.size,t.type,t.lastModfied])},_blob:function(){if(t.ignoreUnknown)return n("[blob]");throw Error('Hashing Blob objects is currently not supported\n(see https://github.com/puleos/object-hash/issues/26)\nUse "options.replacer" or "options.ignoreUnknown"\n')},_domwindow:function(){return n("domwindow")},_bigint:function(t){return n("bigint:"+t.toString())},_process:function(){return n("process")},_timer:function(){return n("timer")},_pipe:function(){return n("pipe")},_tcp:function(){return n("tcp")},_udp:function(){return n("udp")},_tty:function(){return n("tty")},_statwatcher:function(){return n("statwatcher")},_securecontext:function(){return n("securecontext")},_connection:function(){return n("connection")},_zlib:function(){return n("zlib")},_context:function(){return n("context")},_nodescript:function(){return n("nodescript")},_httpparser:function(){return n("httpparser")},_dataview:function(){return n("dataview")},_signal:function(){return n("signal")},_fsevent:function(){return n("fsevent")},_tlswrap:function(){return n("tlswrap")}}}function y(){return{buf:"",write:function(t){this.buf+=t},end:function(t){this.buf+=t},read:function(){return this.buf}}}o.writeToStream=function(t,e,o){return void 0===o&&(o=e,e={}),v(e=_(t,e),o).dispatch(t)}}).call(this,t("lYpoI2"),"undefined"!=typeof self?self:"undefined"!=typeof window?window:{},t("buffer").Buffer,arguments[3],arguments[4],arguments[5],arguments[6],"/fake_9a5aa49d.js","/")},{buffer:3,crypto:5,lYpoI2:11}],2:[function(t,e,o){(function(t,e,n,i,a,r,s,l,c){!function(t){var e="undefined"!=typeof Uint8Array?Uint8Array:Array,o="+".charCodeAt(0),n="/".charCodeAt(0),i="0".charCodeAt(0),a="a".charCodeAt(0),r="A".charCodeAt(0),s="-".charCodeAt(0),l="_".charCodeAt(0);function c(t){return(t=t.charCodeAt(0))===o||t===s?62:t===n||t===l?63:t<i?-1:t<i+10?t-i+26+26:t<r+26?t-r:t<a+26?t-a+26:void 0}t.toByteArray=function(t){var o,n;if(0<t.length%4)throw new Error("Invalid string. Length must be a multiple of 4");var i=t.length,a=(i="="===t.charAt(i-2)?2:"="===t.charAt(i-1)?1:0,new e(3*t.length/4-i)),r=0<i?t.length-4:t.length,s=0;function l(t){a[s++]=t}for(o=0;o<r;o+=4)l((16711680&(n=c(t.charAt(o))<<18|c(t.charAt(o+1))<<12|c(t.charAt(o+2))<<6|c(t.charAt(o+3))))>>16),l((65280&n)>>8),l(255&n);return 2==i?l(255&(n=c(t.charAt(o))<<2|c(t.charAt(o+1))>>4)):1==i&&(l((n=c(t.charAt(o))<<10|c(t.charAt(o+1))<<4|c(t.charAt(o+2))>>2)>>8&255),l(255&n)),a},t.fromByteArray=function(t){var e,o,n,i,a=t.length%3,r="";function s(t){return"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".charAt(t)}for(e=0,n=t.length-a;e<n;e+=3)r+=s((i=o=(t[e]<<16)+(t[e+1]<<8)+t[e+2])>>18&63)+s(i>>12&63)+s(i>>6&63)+s(63&i);switch(a){case 1:r=(r+=s((o=t[t.length-1])>>2))+s(o<<4&63)+"==";break;case 2:r=(r=(r+=s((o=(t[t.length-2]<<8)+t[t.length-1])>>10))+s(o>>4&63))+s(o<<2&63)+"="}return r}}(void 0===o?this.base64js={}:o)}).call(this,t("lYpoI2"),"undefined"!=typeof self?self:"undefined"!=typeof window?window:{},t("buffer").Buffer,arguments[3],arguments[4],arguments[5],arguments[6],"/node_modules/gulp-browserify/node_modules/base64-js/lib/b64.js","/node_modules/gulp-browserify/node_modules/base64-js/lib")},{buffer:3,lYpoI2:11}],3:[function(t,e,o){(function(e,n,i,a,r,s,l,c,u){var d=t("base64-js"),h=t("ieee754");function i(t,e,o){if(!(this instanceof i))return new i(t,e,o);var n,a,r,s,l=typeof t;if("base64"===e&&"string"==l)for(t=(s=t).trim?s.trim():s.replace(/^\s+|\s+$/g,"");t.length%4!=0;)t+="=";if("number"==l)n=A(t);else if("string"==l)n=i.byteLength(t,e);else{if("object"!=l)throw new Error("First argument needs to be a number, array or string.");n=A(t.length)}if(i._useTypedArrays?a=i._augment(new Uint8Array(n)):((a=this).length=n,a._isBuffer=!0),i._useTypedArrays&&"number"==typeof t.byteLength)a._set(t);else if(S(s=t)||i.isBuffer(s)||s&&"object"==typeof s&&"number"==typeof s.length)for(r=0;r<n;r++)i.isBuffer(t)?a[r]=t.readUInt8(r):a[r]=t[r];else if("string"==l)a.write(t,0,e);else if("number"==l&&!i._useTypedArrays&&!o)for(r=0;r<n;r++)a[r]=0;return a}function p(t,e,o,n){var i;if(n||(B("boolean"==typeof o,"missing or invalid endian"),B(null!=e,"missing offset"),B(e+1<t.length,"Trying to read beyond buffer length")),!((n=t.length)<=e))return o?(i=t[e],e+1<n&&(i|=t[e+1]<<8)):(i=t[e]<<8,e+1<n&&(i|=t[e+1])),i}function m(t,e,o,n){var i;if(n||(B("boolean"==typeof o,"missing or invalid endian"),B(null!=e,"missing offset"),B(e+3<t.length,"Trying to read beyond buffer length")),!((n=t.length)<=e))return o?(e+2<n&&(i=t[e+2]<<16),e+1<n&&(i|=t[e+1]<<8),i|=t[e],e+3<n&&(i+=t[e+3]<<24>>>0)):(e+1<n&&(i=t[e+1]<<16),e+2<n&&(i|=t[e+2]<<8),e+3<n&&(i|=t[e+3]),i+=t[e]<<24>>>0),i}function f(t,e,o,n){if(n||(B("boolean"==typeof o,"missing or invalid endian"),B(null!=e,"missing offset"),B(e+1<t.length,"Trying to read beyond buffer length")),!(t.length<=e))return 32768&(n=p(t,e,o,!0))?-1*(65535-n+1):n}function _(t,e,o,n){if(n||(B("boolean"==typeof o,"missing or invalid endian"),B(null!=e,"missing offset"),B(e+3<t.length,"Trying to read beyond buffer length")),!(t.length<=e))return 2147483648&(n=m(t,e,o,!0))?-1*(4294967295-n+1):n}function g(t,e,o,n){return n||(B("boolean"==typeof o,"missing or invalid endian"),B(e+3<t.length,"Trying to read beyond buffer length")),h.read(t,e,o,23,4)}function v(t,e,o,n){return n||(B("boolean"==typeof o,"missing or invalid endian"),B(e+7<t.length,"Trying to read beyond buffer length")),h.read(t,e,o,52,8)}function y(t,e,o,n,i){if(i||(B(null!=e,"missing value"),B("boolean"==typeof n,"missing or invalid endian"),B(null!=o,"missing offset"),B(o+1<t.length,"trying to write beyond buffer length"),j(e,65535)),!((i=t.length)<=o))for(var a=0,r=Math.min(i-o,2);a<r;a++)t[o+a]=(e&255<<8*(n?a:1-a))>>>8*(n?a:1-a)}function b(t,e,o,n,i){if(i||(B(null!=e,"missing value"),B("boolean"==typeof n,"missing or invalid endian"),B(null!=o,"missing offset"),B(o+3<t.length,"trying to write beyond buffer length"),j(e,4294967295)),!((i=t.length)<=o))for(var a=0,r=Math.min(i-o,4);a<r;a++)t[o+a]=e>>>8*(n?a:3-a)&255}function w(t,e,o,n,i){i||(B(null!=e,"missing value"),B("boolean"==typeof n,"missing or invalid endian"),B(null!=o,"missing offset"),B(o+1<t.length,"Trying to write beyond buffer length"),N(e,32767,-32768)),t.length<=o||y(t,0<=e?e:65535+e+1,o,n,i)}function k(t,e,o,n,i){i||(B(null!=e,"missing value"),B("boolean"==typeof n,"missing or invalid endian"),B(null!=o,"missing offset"),B(o+3<t.length,"Trying to write beyond buffer length"),N(e,2147483647,-2147483648)),t.length<=o||b(t,0<=e?e:4294967295+e+1,o,n,i)}function C(t,e,o,n,i){i||(B(null!=e,"missing value"),B("boolean"==typeof n,"missing or invalid endian"),B(null!=o,"missing offset"),B(o+3<t.length,"Trying to write beyond buffer length"),O(e,34028234663852886e22,-34028234663852886e22)),t.length<=o||h.write(t,e,o,n,23,4)}function $(t,e,o,n,i){i||(B(null!=e,"missing value"),B("boolean"==typeof n,"missing or invalid endian"),B(null!=o,"missing offset"),B(o+7<t.length,"Trying to write beyond buffer length"),O(e,17976931348623157e292,-17976931348623157e292)),t.length<=o||h.write(t,e,o,n,52,8)}o.Buffer=i,o.SlowBuffer=i,o.INSPECT_MAX_BYTES=50,i.poolSize=8192,i._useTypedArrays=function(){try{var t=new Uint8Array(/* @__PURE__ */new ArrayBuffer(0));return t.foo=function(){return 42},42===t.foo()&&"function"==typeof t.subarray}catch(e){return!1}}(),i.isEncoding=function(t){switch(String(t).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"binary":case"base64":case"raw":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}},i.isBuffer=function(t){return!(null==t||!t._isBuffer)},i.byteLength=function(t,e){var o;switch(t+="",e||"utf8"){case"hex":o=t.length/2;break;case"utf8":case"utf-8":o=z(t).length;break;case"ascii":case"binary":case"raw":o=t.length;break;case"base64":o=M(t).length;break;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":o=2*t.length;break;default:throw new Error("Unknown encoding")}return o},i.concat=function(t,e){if(B(S(t),"Usage: Buffer.concat(list, [totalLength])\nlist should be an Array."),0===t.length)return new i(0);if(1===t.length)return t[0];if("number"!=typeof e)for(a=e=0;a<t.length;a++)e+=t[a].length;for(var o=new i(e),n=0,a=0;a<t.length;a++){var r=t[a];r.copy(o,n),n+=r.length}return o},i.prototype.write=function(t,e,o,n){isFinite(e)?isFinite(o)||(n=o,o=void 0):(c=n,n=e,e=o,o=c),e=Number(e)||0;var a,r,s,l,c=this.length-e;switch((!o||c<(o=Number(o)))&&(o=c),n=String(n||"utf8").toLowerCase()){case"hex":a=function(t,e,o,n){o=Number(o)||0;var a=t.length-o;(!n||a<(n=Number(n)))&&(n=a),B((a=e.length)%2==0,"Invalid hex string"),a/2<n&&(n=a/2);for(var r=0;r<n;r++){var s=parseInt(e.substr(2*r,2),16);B(!isNaN(s),"Invalid hex string"),t[o+r]=s}return i._charsWritten=2*r,r}(this,t,e,o);break;case"utf8":case"utf-8":r=this,s=e,l=o,a=i._charsWritten=I(z(t),r,s,l);break;case"ascii":case"binary":a=function(t,e,o,n){return i._charsWritten=I(function(t){for(var e=[],o=0;o<t.length;o++)e.push(255&t.charCodeAt(o));return e}(e),t,o,n)}(this,t,e,o);break;case"base64":r=this,s=e,l=o,a=i._charsWritten=I(M(t),r,s,l);break;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":a=function(t,e,o,n){return i._charsWritten=I(function(t){for(var e,o,n=[],i=0;i<t.length;i++)e=(o=t.charCodeAt(i))>>8,o%=256,n.push(o),n.push(e);return n}(e),t,o,n)}(this,t,e,o);break;default:throw new Error("Unknown encoding")}return a},i.prototype.toString=function(t,e,o){var n,i,a,r,s=this;if(t=String(t||"utf8").toLowerCase(),e=Number(e)||0,(o=void 0!==o?Number(o):s.length)===e)return"";switch(t){case"hex":n=function(t,e,o){var n=t.length;(!e||e<0)&&(e=0),(!o||o<0||n<o)&&(o=n);for(var i="",a=e;a<o;a++)i+=T(t[a]);return i}(s,e,o);break;case"utf8":case"utf-8":n=function(t,e,o){var n="",i="";o=Math.min(t.length,o);for(var a=e;a<o;a++)t[a]<=127?(n+=P(i)+String.fromCharCode(t[a]),i=""):i+="%"+t[a].toString(16);return n+P(i)}(s,e,o);break;case"ascii":case"binary":n=function(t,e,o){var n="";o=Math.min(t.length,o);for(var i=e;i<o;i++)n+=String.fromCharCode(t[i]);return n}(s,e,o);break;case"base64":i=s,r=o,n=0===(a=e)&&r===i.length?d.fromByteArray(i):d.fromByteArray(i.slice(a,r));break;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":n=function(t,e,o){for(var n=t.slice(e,o),i="",a=0;a<n.length;a+=2)i+=String.fromCharCode(n[a]+256*n[a+1]);return i}(s,e,o);break;default:throw new Error("Unknown encoding")}return n},i.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}},i.prototype.copy=function(t,e,o,n){if(e=e||0,(n=n||0===n?n:this.length)!==(o=o||0)&&0!==t.length&&0!==this.length){B(o<=n,"sourceEnd < sourceStart"),B(0<=e&&e<t.length,"targetStart out of bounds"),B(0<=o&&o<this.length,"sourceStart out of bounds"),B(0<=n&&n<=this.length,"sourceEnd out of bounds"),n>this.length&&(n=this.length);var a=(n=t.length-e<n-o?t.length-e+o:n)-o;if(a<100||!i._useTypedArrays)for(var r=0;r<a;r++)t[r+e]=this[r+o];else t._set(this.subarray(o,o+a),e)}},i.prototype.slice=function(t,e){var o=this.length;if(t=x(t,o,0),e=x(e,o,o),i._useTypedArrays)return i._augment(this.subarray(t,e));for(var n=e-t,a=new i(n,void 0,!0),r=0;r<n;r++)a[r]=this[r+t];return a},i.prototype.get=function(t){return console.log(".get() is deprecated. Access using array indexes instead."),this.readUInt8(t)},i.prototype.set=function(t,e){return console.log(".set() is deprecated. Access using array indexes instead."),this.writeUInt8(t,e)},i.prototype.readUInt8=function(t,e){if(e||(B(null!=t,"missing offset"),B(t<this.length,"Trying to read beyond buffer length")),!(t>=this.length))return this[t]},i.prototype.readUInt16LE=function(t,e){return p(this,t,!0,e)},i.prototype.readUInt16BE=function(t,e){return p(this,t,!1,e)},i.prototype.readUInt32LE=function(t,e){return m(this,t,!0,e)},i.prototype.readUInt32BE=function(t,e){return m(this,t,!1,e)},i.prototype.readInt8=function(t,e){if(e||(B(null!=t,"missing offset"),B(t<this.length,"Trying to read beyond buffer length")),!(t>=this.length))return 128&this[t]?-1*(255-this[t]+1):this[t]},i.prototype.readInt16LE=function(t,e){return f(this,t,!0,e)},i.prototype.readInt16BE=function(t,e){return f(this,t,!1,e)},i.prototype.readInt32LE=function(t,e){return _(this,t,!0,e)},i.prototype.readInt32BE=function(t,e){return _(this,t,!1,e)},i.prototype.readFloatLE=function(t,e){return g(this,t,!0,e)},i.prototype.readFloatBE=function(t,e){return g(this,t,!1,e)},i.prototype.readDoubleLE=function(t,e){return v(this,t,!0,e)},i.prototype.readDoubleBE=function(t,e){return v(this,t,!1,e)},i.prototype.writeUInt8=function(t,e,o){o||(B(null!=t,"missing value"),B(null!=e,"missing offset"),B(e<this.length,"trying to write beyond buffer length"),j(t,255)),e>=this.length||(this[e]=t)},i.prototype.writeUInt16LE=function(t,e,o){y(this,t,e,!0,o)},i.prototype.writeUInt16BE=function(t,e,o){y(this,t,e,!1,o)},i.prototype.writeUInt32LE=function(t,e,o){b(this,t,e,!0,o)},i.prototype.writeUInt32BE=function(t,e,o){b(this,t,e,!1,o)},i.prototype.writeInt8=function(t,e,o){o||(B(null!=t,"missing value"),B(null!=e,"missing offset"),B(e<this.length,"Trying to write beyond buffer length"),N(t,127,-128)),e>=this.length||(0<=t?this.writeUInt8(t,e,o):this.writeUInt8(255+t+1,e,o))},i.prototype.writeInt16LE=function(t,e,o){w(this,t,e,!0,o)},i.prototype.writeInt16BE=function(t,e,o){w(this,t,e,!1,o)},i.prototype.writeInt32LE=function(t,e,o){k(this,t,e,!0,o)},i.prototype.writeInt32BE=function(t,e,o){k(this,t,e,!1,o)},i.prototype.writeFloatLE=function(t,e,o){C(this,t,e,!0,o)},i.prototype.writeFloatBE=function(t,e,o){C(this,t,e,!1,o)},i.prototype.writeDoubleLE=function(t,e,o){$(this,t,e,!0,o)},i.prototype.writeDoubleBE=function(t,e,o){$(this,t,e,!1,o)},i.prototype.fill=function(t,e,o){if(e=e||0,o=o||this.length,B("number"==typeof(t="string"==typeof(t=t||0)?t.charCodeAt(0):t)&&!isNaN(t),"value is not a number"),B(e<=o,"end < start"),o!==e&&0!==this.length){B(0<=e&&e<this.length,"start out of bounds"),B(0<=o&&o<=this.length,"end out of bounds");for(var n=e;n<o;n++)this[n]=t}},i.prototype.inspect=function(){for(var t=[],e=this.length,n=0;n<e;n++)if(t[n]=T(this[n]),n===o.INSPECT_MAX_BYTES){t[n+1]="...";break}return"<Buffer "+t.join(" ")+">"},i.prototype.toArrayBuffer=function(){if("undefined"==typeof Uint8Array)throw new Error("Buffer.toArrayBuffer not supported in this browser");if(i._useTypedArrays)return new i(this).buffer;for(var t=new Uint8Array(this.length),e=0,o=t.length;e<o;e+=1)t[e]=this[e];return t.buffer};var E=i.prototype;function x(t,e,o){return"number"!=typeof t?o:e<=(t=~~t)?e:0<=t||0<=(t+=e)?t:0}function A(t){return(t=~~Math.ceil(+t))<0?0:t}function S(t){return(Array.isArray||function(t){return"[object Array]"===Object.prototype.toString.call(t)})(t)}function T(t){return t<16?"0"+t.toString(16):t.toString(16)}function z(t){for(var e=[],o=0;o<t.length;o++){var n=t.charCodeAt(o);if(n<=127)e.push(t.charCodeAt(o));else for(var i=o,a=(55296<=n&&n<=57343&&o++,encodeURIComponent(t.slice(i,o+1)).substr(1).split("%")),r=0;r<a.length;r++)e.push(parseInt(a[r],16))}return e}function M(t){return d.toByteArray(t)}function I(t,e,o,n){for(var i=0;i<n&&!(i+o>=e.length||i>=t.length);i++)e[i+o]=t[i];return i}function P(t){try{return decodeURIComponent(t)}catch(t){return String.fromCharCode(65533)}}function j(t,e){B("number"==typeof t,"cannot write a non-number as a number"),B(0<=t,"specified a negative value for writing an unsigned value"),B(t<=e,"value is larger than maximum value for type"),B(Math.floor(t)===t,"value has a fractional component")}function N(t,e,o){B("number"==typeof t,"cannot write a non-number as a number"),B(t<=e,"value larger than maximum allowed value"),B(o<=t,"value smaller than minimum allowed value"),B(Math.floor(t)===t,"value has a fractional component")}function O(t,e,o){B("number"==typeof t,"cannot write a non-number as a number"),B(t<=e,"value larger than maximum allowed value"),B(o<=t,"value smaller than minimum allowed value")}function B(t,e){if(!t)throw new Error(e||"Failed assertion")}i._augment=function(t){return t._isBuffer=!0,t._get=t.get,t._set=t.set,t.get=E.get,t.set=E.set,t.write=E.write,t.toString=E.toString,t.toLocaleString=E.toString,t.toJSON=E.toJSON,t.copy=E.copy,t.slice=E.slice,t.readUInt8=E.readUInt8,t.readUInt16LE=E.readUInt16LE,t.readUInt16BE=E.readUInt16BE,t.readUInt32LE=E.readUInt32LE,t.readUInt32BE=E.readUInt32BE,t.readInt8=E.readInt8,t.readInt16LE=E.readInt16LE,t.readInt16BE=E.readInt16BE,t.readInt32LE=E.readInt32LE,t.readInt32BE=E.readInt32BE,t.readFloatLE=E.readFloatLE,t.readFloatBE=E.readFloatBE,t.readDoubleLE=E.readDoubleLE,t.readDoubleBE=E.readDoubleBE,t.writeUInt8=E.writeUInt8,t.writeUInt16LE=E.writeUInt16LE,t.writeUInt16BE=E.writeUInt16BE,t.writeUInt32LE=E.writeUInt32LE,t.writeUInt32BE=E.writeUInt32BE,t.writeInt8=E.writeInt8,t.writeInt16LE=E.writeInt16LE,t.writeInt16BE=E.writeInt16BE,t.writeInt32LE=E.writeInt32LE,t.writeInt32BE=E.writeInt32BE,t.writeFloatLE=E.writeFloatLE,t.writeFloatBE=E.writeFloatBE,t.writeDoubleLE=E.writeDoubleLE,t.writeDoubleBE=E.writeDoubleBE,t.fill=E.fill,t.inspect=E.inspect,t.toArrayBuffer=E.toArrayBuffer,t}}).call(this,t("lYpoI2"),"undefined"!=typeof self?self:"undefined"!=typeof window?window:{},t("buffer").Buffer,arguments[3],arguments[4],arguments[5],arguments[6],"/node_modules/gulp-browserify/node_modules/buffer/index.js","/node_modules/gulp-browserify/node_modules/buffer")},{"base64-js":2,buffer:3,ieee754:10,lYpoI2:11}],4:[function(t,e,o){(function(o,n,i,a,r,s,l,c,u){i=t("buffer").Buffer;var d=new i(4);d.fill(0),e.exports={hash:function(t,e,o,n){for(var a=e(function(t,e){t.length%4!=0&&(o=t.length+(4-t.length%4),t=i.concat([t,d],o));for(var o,n=[],a=e?t.readInt32BE:t.readInt32LE,r=0;r<t.length;r+=4)n.push(a.call(t,r));return n}(t=i.isBuffer(t)?t:new i(t),n),8*t.length),r=(e=n,new i(o)),s=e?r.writeInt32BE:r.writeInt32LE,l=0;l<a.length;l++)s.call(r,a[l],4*l,!0);return r}}}).call(this,t("lYpoI2"),"undefined"!=typeof self?self:"undefined"!=typeof window?window:{},t("buffer").Buffer,arguments[3],arguments[4],arguments[5],arguments[6],"/node_modules/gulp-browserify/node_modules/crypto-browserify/helpers.js","/node_modules/gulp-browserify/node_modules/crypto-browserify")},{buffer:3,lYpoI2:11}],5:[function(t,e,o){(function(e,n,i,a,r,s,l,c,u){i=t("buffer").Buffer;var d=t("./sha"),h=t("./sha256"),p=t("./rng"),m={sha1:d,sha256:h,md5:t("./md5")},f=64,_=new i(f);function g(t,e){var o=m[t=t||"sha1"],n=[];return o||v("algorithm:",t,"is not yet supported"),{update:function(t){return i.isBuffer(t)||(t=new i(t)),n.push(t),t.length,this},digest:function(t){var a=i.concat(n);a=e?function(t,e,o){i.isBuffer(e)||(e=new i(e)),i.isBuffer(o)||(o=new i(o)),e.length>f?e=t(e):e.length<f&&(e=i.concat([e,_],f));for(var n=new i(f),a=new i(f),r=0;r<f;r++)n[r]=54^e[r],a[r]=92^e[r];return o=t(i.concat([n,o])),t(i.concat([a,o]))}(o,e,a):o(a);return n=null,t?a.toString(t):a}}}function v(){var t=[].slice.call(arguments).join(" ");throw new Error([t,"we accept pull requests","http://github.com/dominictarr/crypto-browserify"].join("\n"))}_.fill(0),o.createHash=function(t){return g(t)},o.createHmac=g,o.randomBytes=function(t,e){if(!e||!e.call)return new i(p(t));try{e.call(this,void 0,new i(p(t)))}catch(t){e(t)}};var y,b=["createCredentials","createCipher","createCipheriv","createDecipher","createDecipheriv","createSign","createVerify","createDiffieHellman","pbkdf2"],w=function(t){o[t]=function(){v("sorry,",t,"is not implemented yet")}};for(y in b)w(b[y])}).call(this,t("lYpoI2"),"undefined"!=typeof self?self:"undefined"!=typeof window?window:{},t("buffer").Buffer,arguments[3],arguments[4],arguments[5],arguments[6],"/node_modules/gulp-browserify/node_modules/crypto-browserify/index.js","/node_modules/gulp-browserify/node_modules/crypto-browserify")},{"./md5":6,"./rng":7,"./sha":8,"./sha256":9,buffer:3,lYpoI2:11}],6:[function(t,e,o){(function(o,n,i,a,r,s,l,c,u){var d=t("./helpers");function h(t,e){t[e>>5]|=128<<e%32,t[14+(e+64>>>9<<4)]=e;for(var o=1732584193,n=-271733879,i=-1732584194,a=271733878,r=0;r<t.length;r+=16){var s=o,l=n,c=i,u=a;o=m(o,n,i,a,t[r+0],7,-680876936),a=m(a,o,n,i,t[r+1],12,-389564586),i=m(i,a,o,n,t[r+2],17,606105819),n=m(n,i,a,o,t[r+3],22,-1044525330);o=m(o,n,i,a,t[r+4],7,-176418897),a=m(a,o,n,i,t[r+5],12,1200080426),i=m(i,a,o,n,t[r+6],17,-1473231341),n=m(n,i,a,o,t[r+7],22,-45705983),o=m(o,n,i,a,t[r+8],7,1770035416),a=m(a,o,n,i,t[r+9],12,-1958414417),i=m(i,a,o,n,t[r+10],17,-42063),n=m(n,i,a,o,t[r+11],22,-1990404162),o=m(o,n,i,a,t[r+12],7,1804603682),a=m(a,o,n,i,t[r+13],12,-40341101),i=m(i,a,o,n,t[r+14],17,-1502002290),o=f(o,n=m(n,i,a,o,t[r+15],22,1236535329),i,a,t[r+1],5,-165796510),a=f(a,o,n,i,t[r+6],9,-1069501632),i=f(i,a,o,n,t[r+11],14,643717713),n=f(n,i,a,o,t[r+0],20,-373897302),o=f(o,n,i,a,t[r+5],5,-701558691),a=f(a,o,n,i,t[r+10],9,38016083),i=f(i,a,o,n,t[r+15],14,-660478335),n=f(n,i,a,o,t[r+4],20,-405537848),o=f(o,n,i,a,t[r+9],5,568446438),a=f(a,o,n,i,t[r+14],9,-1019803690),i=f(i,a,o,n,t[r+3],14,-187363961),n=f(n,i,a,o,t[r+8],20,1163531501),o=f(o,n,i,a,t[r+13],5,-1444681467),a=f(a,o,n,i,t[r+2],9,-51403784),i=f(i,a,o,n,t[r+7],14,1735328473),o=_(o,n=f(n,i,a,o,t[r+12],20,-1926607734),i,a,t[r+5],4,-378558),a=_(a,o,n,i,t[r+8],11,-2022574463),i=_(i,a,o,n,t[r+11],16,1839030562),n=_(n,i,a,o,t[r+14],23,-35309556),o=_(o,n,i,a,t[r+1],4,-1530992060),a=_(a,o,n,i,t[r+4],11,1272893353),i=_(i,a,o,n,t[r+7],16,-155497632),n=_(n,i,a,o,t[r+10],23,-1094730640),o=_(o,n,i,a,t[r+13],4,681279174),a=_(a,o,n,i,t[r+0],11,-358537222),i=_(i,a,o,n,t[r+3],16,-722521979),n=_(n,i,a,o,t[r+6],23,76029189),o=_(o,n,i,a,t[r+9],4,-640364487),a=_(a,o,n,i,t[r+12],11,-421815835),i=_(i,a,o,n,t[r+15],16,530742520),o=g(o,n=_(n,i,a,o,t[r+2],23,-995338651),i,a,t[r+0],6,-198630844),a=g(a,o,n,i,t[r+7],10,1126891415),i=g(i,a,o,n,t[r+14],15,-1416354905),n=g(n,i,a,o,t[r+5],21,-57434055),o=g(o,n,i,a,t[r+12],6,1700485571),a=g(a,o,n,i,t[r+3],10,-1894986606),i=g(i,a,o,n,t[r+10],15,-1051523),n=g(n,i,a,o,t[r+1],21,-2054922799),o=g(o,n,i,a,t[r+8],6,1873313359),a=g(a,o,n,i,t[r+15],10,-30611744),i=g(i,a,o,n,t[r+6],15,-1560198380),n=g(n,i,a,o,t[r+13],21,1309151649),o=g(o,n,i,a,t[r+4],6,-145523070),a=g(a,o,n,i,t[r+11],10,-1120210379),i=g(i,a,o,n,t[r+2],15,718787259),n=g(n,i,a,o,t[r+9],21,-343485551),o=v(o,s),n=v(n,l),i=v(i,c),a=v(a,u)}return Array(o,n,i,a)}function p(t,e,o,n,i,a){return v((e=v(v(e,t),v(n,a)))<<i|e>>>32-i,o)}function m(t,e,o,n,i,a,r){return p(e&o|~e&n,t,e,i,a,r)}function f(t,e,o,n,i,a,r){return p(e&n|o&~n,t,e,i,a,r)}function _(t,e,o,n,i,a,r){return p(e^o^n,t,e,i,a,r)}function g(t,e,o,n,i,a,r){return p(o^(e|~n),t,e,i,a,r)}function v(t,e){var o=(65535&t)+(65535&e);return(t>>16)+(e>>16)+(o>>16)<<16|65535&o}e.exports=function(t){return d.hash(t,h,16)}}).call(this,t("lYpoI2"),"undefined"!=typeof self?self:"undefined"!=typeof window?window:{},t("buffer").Buffer,arguments[3],arguments[4],arguments[5],arguments[6],"/node_modules/gulp-browserify/node_modules/crypto-browserify/md5.js","/node_modules/gulp-browserify/node_modules/crypto-browserify")},{"./helpers":4,buffer:3,lYpoI2:11}],7:[function(t,e,o){(function(t,o,n,i,a,r,s,l,c){e.exports=function(t){for(var e,o=new Array(t),n=0;n<t;n++)!(3&n)&&(e=4294967296*Math.random()),o[n]=e>>>((3&n)<<3)&255;return o}}).call(this,t("lYpoI2"),"undefined"!=typeof self?self:"undefined"!=typeof window?window:{},t("buffer").Buffer,arguments[3],arguments[4],arguments[5],arguments[6],"/node_modules/gulp-browserify/node_modules/crypto-browserify/rng.js","/node_modules/gulp-browserify/node_modules/crypto-browserify")},{buffer:3,lYpoI2:11}],8:[function(t,e,o){(function(o,n,i,a,r,s,l,c,u){var d=t("./helpers");function h(t,e){t[e>>5]|=128<<24-e%32,t[15+(e+64>>9<<4)]=e;for(var o,n,i,a=Array(80),r=1732584193,s=-271733879,l=-1732584194,c=271733878,u=-1009589776,d=0;d<t.length;d+=16){for(var h=r,f=s,_=l,g=c,v=u,y=0;y<80;y++){a[y]=y<16?t[d+y]:m(a[y-3]^a[y-8]^a[y-14]^a[y-16],1);var b=p(p(m(r,5),(b=s,n=l,i=c,(o=y)<20?b&n|~b&i:!(o<40)&&o<60?b&n|b&i|n&i:b^n^i)),p(p(u,a[y]),(o=y)<20?1518500249:o<40?1859775393:o<60?-1894007588:-899497514));u=c,c=l,l=m(s,30),s=r,r=b}r=p(r,h),s=p(s,f),l=p(l,_),c=p(c,g),u=p(u,v)}return Array(r,s,l,c,u)}function p(t,e){var o=(65535&t)+(65535&e);return(t>>16)+(e>>16)+(o>>16)<<16|65535&o}function m(t,e){return t<<e|t>>>32-e}e.exports=function(t){return d.hash(t,h,20,!0)}}).call(this,t("lYpoI2"),"undefined"!=typeof self?self:"undefined"!=typeof window?window:{},t("buffer").Buffer,arguments[3],arguments[4],arguments[5],arguments[6],"/node_modules/gulp-browserify/node_modules/crypto-browserify/sha.js","/node_modules/gulp-browserify/node_modules/crypto-browserify")},{"./helpers":4,buffer:3,lYpoI2:11}],9:[function(t,e,o){(function(o,n,i,a,r,s,l,c,u){function d(t,e){var o=(65535&t)+(65535&e);return(t>>16)+(e>>16)+(o>>16)<<16|65535&o}function h(t,e){var o,n=new Array(1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298),i=new Array(1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225),a=new Array(64);t[e>>5]|=128<<24-e%32,t[15+(e+64>>9<<4)]=e;for(var r,s,l=0;l<t.length;l+=16){for(var c=i[0],u=i[1],h=i[2],p=i[3],_=i[4],g=i[5],v=i[6],y=i[7],b=0;b<64;b++)a[b]=b<16?t[b+l]:d(d(d((s=a[b-2],m(s,17)^m(s,19)^f(s,10)),a[b-7]),(s=a[b-15],m(s,7)^m(s,18)^f(s,3))),a[b-16]),o=d(d(d(d(y,m(s=_,6)^m(s,11)^m(s,25)),_&g^~_&v),n[b]),a[b]),r=d(m(r=c,2)^m(r,13)^m(r,22),c&u^c&h^u&h),y=v,v=g,g=_,_=d(p,o),p=h,h=u,u=c,c=d(o,r);i[0]=d(c,i[0]),i[1]=d(u,i[1]),i[2]=d(h,i[2]),i[3]=d(p,i[3]),i[4]=d(_,i[4]),i[5]=d(g,i[5]),i[6]=d(v,i[6]),i[7]=d(y,i[7])}return i}var p=t("./helpers"),m=function(t,e){return t>>>e|t<<32-e},f=function(t,e){return t>>>e};e.exports=function(t){return p.hash(t,h,32,!0)}}).call(this,t("lYpoI2"),"undefined"!=typeof self?self:"undefined"!=typeof window?window:{},t("buffer").Buffer,arguments[3],arguments[4],arguments[5],arguments[6],"/node_modules/gulp-browserify/node_modules/crypto-browserify/sha256.js","/node_modules/gulp-browserify/node_modules/crypto-browserify")},{"./helpers":4,buffer:3,lYpoI2:11}],10:[function(t,e,o){(function(t,e,n,i,a,r,s,l,c){o.read=function(t,e,o,n,i){var a,r,s=8*i-n-1,l=(1<<s)-1,c=l>>1,u=-7,d=o?i-1:0,h=o?-1:1;i=t[e+d];for(d+=h,a=i&(1<<-u)-1,i>>=-u,u+=s;0<u;a=256*a+t[e+d],d+=h,u-=8);for(r=a&(1<<-u)-1,a>>=-u,u+=n;0<u;r=256*r+t[e+d],d+=h,u-=8);if(0===a)a=1-c;else{if(a===l)return r?NaN:1/0*(i?-1:1);r+=Math.pow(2,n),a-=c}return(i?-1:1)*r*Math.pow(2,a-n)},o.write=function(t,e,o,n,i,a){var r,s,l=8*a-i-1,c=(1<<l)-1,u=c>>1,d=23===i?Math.pow(2,-24)-Math.pow(2,-77):0,h=n?0:a-1,p=n?1:-1;a=e<0||0===e&&1/e<0?1:0;for(e=Math.abs(e),isNaN(e)||e===1/0?(s=isNaN(e)?1:0,r=c):(r=Math.floor(Math.log(e)/Math.LN2),e*(n=Math.pow(2,-r))<1&&(r--,n*=2),2<=(e+=1<=r+u?d/n:d*Math.pow(2,1-u))*n&&(r++,n/=2),c<=r+u?(s=0,r=c):1<=r+u?(s=(e*n-1)*Math.pow(2,i),r+=u):(s=e*Math.pow(2,u-1)*Math.pow(2,i),r=0));8<=i;t[o+h]=255&s,h+=p,s/=256,i-=8);for(r=r<<i|s,l+=i;0<l;t[o+h]=255&r,h+=p,r/=256,l-=8);t[o+h-p]|=128*a}}).call(this,t("lYpoI2"),"undefined"!=typeof self?self:"undefined"!=typeof window?window:{},t("buffer").Buffer,arguments[3],arguments[4],arguments[5],arguments[6],"/node_modules/gulp-browserify/node_modules/ieee754/index.js","/node_modules/gulp-browserify/node_modules/ieee754")},{buffer:3,lYpoI2:11}],11:[function(t,e,o){(function(t,o,n,i,a,r,s,l,c){var u,d,h;function p(){}(t=e.exports={}).nextTick=(d="undefined"!=typeof window&&window.setImmediate,h="undefined"!=typeof window&&window.postMessage&&window.addEventListener,d?function(t){return window.setImmediate(t)}:h?(u=[],window.addEventListener("message",function(t){var e=t.source;e!==window&&null!==e||"process-tick"!==t.data||(t.stopPropagation(),0<u.length&&u.shift()())},!0),function(t){u.push(t),window.postMessage("process-tick","*")}):function(t){setTimeout(t,0)}),t.title="browser",t.browser=!0,t.env={},t.argv=[],t.on=p,t.addListener=p,t.once=p,t.off=p,t.removeListener=p,t.removeAllListeners=p,t.emit=p,t.binding=function(t){throw new Error("process.binding is not supported")},t.cwd=function(){return"/"},t.chdir=function(t){throw new Error("process.chdir is not supported")}}).call(this,t("lYpoI2"),"undefined"!=typeof self?self:"undefined"!=typeof window?window:{},t("buffer").Buffer,arguments[3],arguments[4],arguments[5],arguments[6],"/node_modules/gulp-browserify/node_modules/process/browser.js","/node_modules/gulp-browserify/node_modules/process")},{buffer:3,lYpoI2:11}]},{},[1])(1)})}),fv=kt(()=>{Xg=class{constructor(t){this._cache=/* @__PURE__ */new Map,this._expiration=t}get(t){return this._cache.get(t)}set(t,e){this._cache.set(t,e),this._expiration&&window.setTimeout(()=>this._cache.delete(t),this._expiration)}has(t){return this._cache.has(t)}}}),_v=kt(()=>{Ag(),Zg=new Set(["clear-night","cloudy","fog","lightning","lightning-rainy","partlycloudy","pouring","rainy","hail","snowy","snowy-rainy","sunny","windy","windy-variant"]),Jg=t=>{if(!t||!t.startsWith("weather-"))return;const e=t.replace("weather-","");return Zg.has(e)?Cg(e,!0):void 0}}),gv=/* @__PURE__ */$t({EntityChipEditor:()=>tv}),vv=kt(()=>{Vt(),Oe(),pi(),D_(),tg(),mg(),ic(),Qg=[{name:"entity",selector:{entity:{}}},{name:"icon",selector:{template:{}}},{name:"icon_color",selector:{template:{}}},{name:"picture",selector:{template:{}}},{name:"content",selector:{template:{}}},...S_()],tv=class extends Nt{constructor(...t){super(...t),this._translations=new U_(this,"card.template")}setConfig(t){this._config=t}get _computeLabel(){const{computeLabel:t,computeHelper:e}=this._translations;return o=>{const n=t(o);return"entity"===o.name?`${n} (${e(o)})`:n}}render(){return this.hass&&this._config?J`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${Qg}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `:et}_valueChanged(t){ge(this,"config-changed",{config:t.detail.value})}},oc([Kt({attribute:!1})],tv.prototype,"hass",void 0),oc([ne()],tv.prototype,"_config",void 0),tv=oc([Bt(dg("template"))],tv)});Vt(),Oe(),Re();var yv=/* @__PURE__ */Et(mv());pi(),fv(),s_(),_v(),mg(),Ag(),ic(),oe();var bv,wv,kv=new Xg(1e3),Cv=["content","icon","icon_color","picture"],$v=class extends Nt{constructor(...t){super(...t),this._unsubRenderTemplates=/* @__PURE__ */new Map}static async getConfigElement(){return await Promise.resolve().then(()=>(vv(),gv)),document.createElement(dg("template"))}static async getStubConfig(t){return{type:"template"}}setConfig(t){Cv.forEach(e=>{var o,n;(null===(o=this._config)||void 0===o?void 0:o[e])===t[e]&&(null===(n=this._config)||void 0===n?void 0:n.entity)==t.entity||this._tryDisconnectKey(e)}),this._config=ee({tap_action:{action:"toggle"},hold_action:{action:"more-info"}},t)}connectedCallback(){super.connectedCallback(),this._tryConnect()}disconnectedCallback(){if(super.disconnectedCallback(),this._tryDisconnect(),this._config&&this._templateResults){const t=this._computeCacheKey();kv.set(t,this._templateResults)}}_computeCacheKey(){return(0,yv.default)(this._config)}willUpdate(t){if(super.willUpdate(t),this._config&&!this._templateResults){const t=this._computeCacheKey();kv.has(t)?this._templateResults=kv.get(t):this._templateResults={}}}_handleAction(t){jn(this,this.hass,this._config,t.detail.action)}isTemplate(t){var e;const o=null===(e=this._config)||void 0===e?void 0:e[t];return"string"==typeof o&&o.includes("{")}getValue(t){var e,o;return this.isTemplate(t)?null===(e=this._templateResults)||void 0===e||null===(e=e[t])||void 0===e||null===(e=e.result)||void 0===e?void 0:e.toString():null===(o=this._config)||void 0===o?void 0:o[t]}render(){if(!this.hass||!this._config)return et;const t=this.getValue("icon"),e=this.getValue("icon_color"),o=this.getValue("content"),n=this.getValue("picture"),i=Mo(this.hass),a=Jg(t);return J`
      <mushroom-chip
        ?rtl=${i}
        @action=${this._handleAction}
        .actionHandler=${Pn({hasHold:qn(this._config.hold_action),hasDoubleClick:qn(this._config.double_tap_action)})}
        .avatar=${n?this.hass.hassUrl(n):void 0}
        .avatarOnly=${n&&!o||!1}
      >
        ${n?et:a||(t?this.renderIcon(t,e):et)}
        ${o?this.renderContent(o):et}
      </mushroom-chip>
    `}renderIcon(t,e){const o={};return e&&(o["--color"]=`rgb(${n_(e)})`),J`<ha-state-icon
      .hass=${this.hass}
      .icon=${t}
      style=${fe(o)}
    ></ha-state-icon>`}renderContent(t){return J`<span>${t}</span>`}updated(t){super.updated(t),this._config&&this.hass&&this._tryConnect()}async _tryConnect(){var t=this;Cv.forEach(e=>{t._tryConnectKey(e)})}async _tryConnectKey(t){var e=this;if(void 0===e._unsubRenderTemplates.get(t)&&e.hass&&e._config&&e.isTemplate(t))try{var o;const n=Sn(e.hass.connection,o=>{e._templateResults=ee(ee({},e._templateResults),{},{[t]:o})},{template:null!==(o=e._config[t])&&void 0!==o?o:"",entity_ids:e._config.entity_id,variables:{config:e._config,user:e.hass.user.name,entity:e._config.entity},strict:!0});e._unsubRenderTemplates.set(t,n),await n}catch(i){var n;const o={result:null!==(n=e._config[t])&&void 0!==n?n:"",listeners:{all:!1,domains:[],entities:[],time:!1}};e._templateResults=ee(ee({},e._templateResults),{},{[t]:o}),e._unsubRenderTemplates.delete(t)}}async _tryDisconnect(){var t=this;Cv.forEach(e=>{t._tryDisconnectKey(e)})}async _tryDisconnectKey(t){const e=this._unsubRenderTemplates.get(t);if(e){this._unsubRenderTemplates.delete(t);try{await(await e)()}catch(o){if("not_found"!==o.code&&"template_error"!==o.code)throw o}}}static get styles(){return l`
      mushroom-chip {
        cursor: pointer;
      }
      ha-state-icon {
        color: var(--color);
      }
      ${kg}
    `}};oc([Kt({attribute:!1})],$v.prototype,"hass",void 0),oc([ne()],$v.prototype,"_config",void 0),oc([ne()],$v.prototype,"_templateResults",void 0),oc([ne()],$v.prototype,"_unsubRenderTemplates",void 0),$v=oc([Bt(ug("template"))],$v);var Ev,xv,Av,Sv,Tv,zv,Mv,Iv,Pv,jv,Nv,Ov,Bv,Dv,Hv,Lv,Rv,Uv,Vv,Fv,Kv,Gv,qv,Yv,Wv,Xv,Zv,Jv,Qv,ty,ey,oy,ny,iy,ay,ry,sy,ly,cy,uy,dy,hy,py,my,fy,_y,gy,vy,yy,by,wy,ky,Cy,$y,Ey,xy,Ay,Sy,Ty,zy,My,Iy,Py,jy,Ny,Oy,By,Dy,Hy,Ly,Ry,Uy,Vy,Fy,Ky,Gy,qy,Yy,Wy,Xy,Zy,Jy,Qy,tb,eb,ob,nb,ib,ab,rb,sb=kt(()=>{bv=()=>{var t;customElements.get("hui-card-features-editor")||(null===(t=customElements.get("hui-tile-card"))||void 0===t||t.getConfigElement())},wv=async t=>{let e=customElements.get(t);return e||(await customElements.whenDefined(t),customElements.get(t))}});function lb(t){return null==t}function cb(t){return"object"==typeof t&&null!==t}function ub(t){return Array.isArray(t)?t:lb(t)?[]:[t]}function db(t,e){var o,n,i,a;if(e)for(o=0,n=(a=Object.keys(e)).length;o<n;o+=1)t[i=a[o]]=e[i];return t}function hb(t,e){var o,n="";for(o=0;o<e;o+=1)n+=t;return n}function pb(t){return 0===t&&Number.NEGATIVE_INFINITY===1/t}function mb(t,e){var o="",n=t.reason||"(unknown reason)";return t.mark?(t.mark.name&&(o+='in "'+t.mark.name+'" '),o+="("+(t.mark.line+1)+":"+(t.mark.column+1)+")",!e&&t.mark.snippet&&(o+="\n\n"+t.mark.snippet),n+" "+o):n}function fb(t,e){Error.call(this),this.name="YAMLException",this.reason=t,this.mark=e,this.message=mb(this,!1),Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=/* @__PURE__ */(new Error).stack||""}function _b(t,e,o,n,i){var a="",r="",s=Math.floor(i/2)-1;return n-e>s&&(e=n-s+(a=" ... ").length),o-n>s&&(o=n+s-(r=" ...").length),{str:a+t.slice(e,o).replace(/\t/g,"→")+r,pos:n-e+a.length}}function gb(t,e){return Ev.repeat(" ",e-t.length)+t}function vb(t,e){if(e=Object.create(e||null),!t.buffer)return null;e.maxLength||(e.maxLength=79),"number"!=typeof e.indent&&(e.indent=1),"number"!=typeof e.linesBefore&&(e.linesBefore=3),"number"!=typeof e.linesAfter&&(e.linesAfter=2);for(var o,n=/\r?\n|\r|\0/g,i=[0],a=[],r=-1;o=n.exec(t.buffer);)a.push(o.index),i.push(o.index+o[0].length),t.position<=o.index&&r<0&&(r=i.length-2);r<0&&(r=i.length-1);var s,l,c="",u=Math.min(t.line+e.linesAfter,a.length).toString().length,d=e.maxLength-(e.indent+u+3);for(s=1;s<=e.linesBefore&&!(r-s<0);s++)l=_b(t.buffer,i[r-s],a[r-s],t.position-(i[r]-i[r-s]),d),c=Ev.repeat(" ",e.indent)+gb((t.line-s+1).toString(),u)+" | "+l.str+"\n"+c;for(l=_b(t.buffer,i[r],a[r],t.position,d),c+=Ev.repeat(" ",e.indent)+gb((t.line+1).toString(),u)+" | "+l.str+"\n",c+=Ev.repeat("-",e.indent+u+3+l.pos)+"^\n",s=1;s<=e.linesAfter&&!(r+s>=a.length);s++)l=_b(t.buffer,i[r+s],a[r+s],t.position-(i[r]-i[r+s]),d),c+=Ev.repeat(" ",e.indent)+gb((t.line+s+1).toString(),u)+" | "+l.str+"\n";return c.replace(/\n$/,"")}function yb(t,e){if(e=e||{},Object.keys(e).forEach(function(e){if(-1===Sv.indexOf(e))throw new xv('Unknown option "'+e+'" is met in definition of "'+t+'" YAML type.')}),this.options=e,this.tag=t,this.kind=e.kind||null,this.resolve=e.resolve||function(){return!0},this.construct=e.construct||function(t){return t},this.instanceOf=e.instanceOf||null,this.predicate=e.predicate||null,this.represent=e.represent||null,this.representName=e.representName||null,this.defaultStyle=e.defaultStyle||null,this.multi=e.multi||!1,this.styleAliases=function(t){var e={};return null!==t&&Object.keys(t).forEach(function(o){t[o].forEach(function(t){e[String(t)]=o})}),e}(e.styleAliases||null),-1===Tv.indexOf(this.kind))throw new xv('Unknown kind "'+this.kind+'" is specified for "'+t+'" YAML type.')}function bb(t,e){var o=[];return t[e].forEach(function(t){var e=o.length;o.forEach(function(o,n){o.tag===t.tag&&o.kind===t.kind&&o.multi===t.multi&&(e=n)}),o[e]=t}),o}function wb(t){return this.extend(t)}function kb(t){if(null===t)return!0;var e=t.length;return 1===e&&"~"===t||4===e&&("null"===t||"Null"===t||"NULL"===t)}function Cb(){return null}function $b(t){return null===t}function Eb(t){if(null===t)return!1;var e=t.length;return 4===e&&("true"===t||"True"===t||"TRUE"===t)||5===e&&("false"===t||"False"===t||"FALSE"===t)}function xb(t){return"true"===t||"True"===t||"TRUE"===t}function Ab(t){return"[object Boolean]"===Object.prototype.toString.call(t)}function Sb(t){return 48<=t&&t<=57||65<=t&&t<=70||97<=t&&t<=102}function Tb(t){return 48<=t&&t<=55}function zb(t){return 48<=t&&t<=57}function Mb(t){if(null===t)return!1;var e,o=t.length,n=0,i=!1;if(!o)return!1;if("-"!==(e=t[n])&&"+"!==e||(e=t[++n]),"0"===e){if(n+1===o)return!0;if("b"===(e=t[++n])){for(n++;n<o;n++)if("_"!==(e=t[n])){if("0"!==e&&"1"!==e)return!1;i=!0}return i&&"_"!==e}if("x"===e){for(n++;n<o;n++)if("_"!==(e=t[n])){if(!Sb(t.charCodeAt(n)))return!1;i=!0}return i&&"_"!==e}if("o"===e){for(n++;n<o;n++)if("_"!==(e=t[n])){if(!Tb(t.charCodeAt(n)))return!1;i=!0}return i&&"_"!==e}}if("_"===e)return!1;for(;n<o;n++)if("_"!==(e=t[n])){if(!zb(t.charCodeAt(n)))return!1;i=!0}return!(!i||"_"===e)}function Ib(t){var e,o=t,n=1;if(-1!==o.indexOf("_")&&(o=o.replace(/_/g,"")),"-"!==(e=o[0])&&"+"!==e||("-"===e&&(n=-1),e=(o=o.slice(1))[0]),"0"===o)return 0;if("0"===e){if("b"===o[1])return n*parseInt(o.slice(2),2);if("x"===o[1])return n*parseInt(o.slice(2),16);if("o"===o[1])return n*parseInt(o.slice(2),8)}return n*parseInt(o,10)}function Pb(t){return"[object Number]"===Object.prototype.toString.call(t)&&t%1==0&&!Ev.isNegativeZero(t)}function jb(t){return null!==t&&!(!Hv.test(t)||"_"===t[t.length-1])}function Nb(t){var e=t.replace(/_/g,"").toLowerCase(),o="-"===e[0]?-1:1;return"+-".indexOf(e[0])>=0&&(e=e.slice(1)),".inf"===e?1===o?Number.POSITIVE_INFINITY:Number.NEGATIVE_INFINITY:".nan"===e?NaN:o*parseFloat(e,10)}function Ob(t,e){var o;if(isNaN(t))switch(e){case"lowercase":return".nan";case"uppercase":return".NAN";case"camelcase":return".NaN"}else if(Number.POSITIVE_INFINITY===t)switch(e){case"lowercase":return".inf";case"uppercase":return".INF";case"camelcase":return".Inf"}else if(Number.NEGATIVE_INFINITY===t)switch(e){case"lowercase":return"-.inf";case"uppercase":return"-.INF";case"camelcase":return"-.Inf"}else if(Ev.isNegativeZero(t))return"-0.0";return o=t.toString(10),Lv.test(o)?o.replace("e",".e"):o}function Bb(t){return"[object Number]"===Object.prototype.toString.call(t)&&(t%1!=0||Ev.isNegativeZero(t))}function Db(t){return null!==t&&(null!==Fv.exec(t)||null!==Kv.exec(t))}function Hb(t){var e,o,n,i,a,r,s,l,c=0,u=null;if(null===(e=Fv.exec(t))&&(e=Kv.exec(t)),null===e)throw new Error("Date resolve error");if(o=+e[1],n=+e[2]-1,i=+e[3],!e[4])return new Date(Date.UTC(o,n,i));if(a=+e[4],r=+e[5],s=+e[6],e[7]){for(c=e[7].slice(0,3);c.length<3;)c+="0";c=+c}return e[9]&&(u=6e4*(60*+e[10]+ +(e[11]||0)),"-"===e[9]&&(u=-u)),l=new Date(Date.UTC(o,n,i,a,r,s,c)),u&&l.setTime(l.getTime()-u),l}function Lb(t){return t.toISOString()}function Rb(t){return"<<"===t||null===t}function Ub(t){if(null===t)return!1;var e,o,n=0,i=t.length,a=Yv;for(o=0;o<i;o++)if(!((e=a.indexOf(t.charAt(o)))>64)){if(e<0)return!1;n+=6}return n%8==0}function Vb(t){var e,o,n=t.replace(/[\r\n=]/g,""),i=n.length,a=Yv,r=0,s=[];for(e=0;e<i;e++)e%4==0&&e&&(s.push(r>>16&255),s.push(r>>8&255),s.push(255&r)),r=r<<6|a.indexOf(n.charAt(e));return 0===(o=i%4*6)?(s.push(r>>16&255),s.push(r>>8&255),s.push(255&r)):18===o?(s.push(r>>10&255),s.push(r>>2&255)):12===o&&s.push(r>>4&255),new Uint8Array(s)}function Fb(t){var e,o,n="",i=0,a=t.length,r=Yv;for(e=0;e<a;e++)e%3==0&&e&&(n+=r[i>>18&63],n+=r[i>>12&63],n+=r[i>>6&63],n+=r[63&i]),i=(i<<8)+t[e];return 0===(o=a%3)?(n+=r[i>>18&63],n+=r[i>>12&63],n+=r[i>>6&63],n+=r[63&i]):2===o?(n+=r[i>>10&63],n+=r[i>>4&63],n+=r[i<<2&63],n+=r[64]):1===o&&(n+=r[i>>2&63],n+=r[i<<4&63],n+=r[64],n+=r[64]),n}function Kb(t){return"[object Uint8Array]"===Object.prototype.toString.call(t)}function Gb(t){if(null===t)return!0;var e,o,n,i,a,r=[],s=t;for(e=0,o=s.length;e<o;e+=1){if(n=s[e],a=!1,"[object Object]"!==Zv.call(n))return!1;for(i in n)if(Xv.call(n,i)){if(a)return!1;a=!0}if(!a)return!1;if(-1!==r.indexOf(i))return!1;r.push(i)}return!0}function qb(t){return null!==t?t:[]}function Yb(t){if(null===t)return!0;var e,o,n,i,a,r=t;for(a=new Array(r.length),e=0,o=r.length;e<o;e+=1){if(n=r[e],"[object Object]"!==Qv.call(n))return!1;if(1!==(i=Object.keys(n)).length)return!1;a[e]=[i[0],n[i[0]]]}return!0}function Wb(t){if(null===t)return[];var e,o,n,i,a,r=t;for(a=new Array(r.length),e=0,o=r.length;e<o;e+=1)n=r[e],i=Object.keys(n),a[e]=[i[0],n[i[0]]];return a}function Xb(t){if(null===t)return!0;var e,o=t;for(e in o)if(ey.call(o,e)&&null!==o[e])return!1;return!0}function Zb(t){return null!==t?t:{}}function Jb(t){return Object.prototype.toString.call(t)}function Qb(t){return 10===t||13===t}function tw(t){return 9===t||32===t}function ew(t){return 9===t||32===t||10===t||13===t}function ow(t){return 44===t||91===t||93===t||123===t||125===t}function nw(t){var e;return 48<=t&&t<=57?t-48:97<=(e=32|t)&&e<=102?e-97+10:-1}function iw(t){return 120===t?2:117===t?4:85===t?8:0}function aw(t){return 48<=t&&t<=57?t-48:-1}function rw(t){return 48===t?"\0":97===t?"":98===t?"\b":116===t||9===t?"\t":110===t?"\n":118===t?"\v":102===t?"\f":114===t?"\r":101===t?"":32===t?" ":34===t?'"':47===t?"/":92===t?"\\":78===t?"":95===t?" ":76===t?"\u2028":80===t?"\u2029":""}function sw(t){return t<=65535?String.fromCharCode(t):String.fromCharCode(55296+(t-65536>>10),56320+(t-65536&1023))}function lw(t,e,o){"__proto__"===e?Object.defineProperty(t,e,{configurable:!0,enumerable:!0,writable:!0,value:o}):t[e]=o}function cw(t,e){this.input=t,this.filename=e.filename||null,this.schema=e.schema||ny,this.onWarning=e.onWarning||null,this.legacy=e.legacy||!1,this.json=e.json||!1,this.listener=e.listener||null,this.implicitTypes=this.schema.compiledImplicit,this.typeMap=this.schema.compiledTypeMap,this.length=t.length,this.position=0,this.line=0,this.lineStart=0,this.lineIndent=0,this.firstTabInLine=-1,this.documents=[]}function uw(t,e){var o={name:t.filename,buffer:t.input.slice(0,-1),position:t.position,line:t.line,column:t.position-t.lineStart};return o.snippet=Av(o),new xv(e,o)}function dw(t,e){throw uw(t,e)}function hw(t,e){t.onWarning&&t.onWarning.call(null,uw(t,e))}function pw(t,e,o,n){var i,a,r,s;if(e<o){if(s=t.input.slice(e,o),n)for(i=0,a=s.length;i<a;i+=1)9===(r=s.charCodeAt(i))||32<=r&&r<=1114111||dw(t,"expected valid JSON character");else hy.test(s)&&dw(t,"the stream contains non-printable characters");t.result+=s}}function mw(t,e,o,n){var i,a,r,s;for(Ev.isObject(o)||dw(t,"cannot merge mappings; the provided source object is unacceptable"),r=0,s=(i=Object.keys(o)).length;r<s;r+=1)a=i[r],iy.call(e,a)||(lw(e,a,o[a]),n[a]=!0)}function fw(t,e,o,n,i,a,r,s,l){var c,u;if(Array.isArray(i))for(c=0,u=(i=Array.prototype.slice.call(i)).length;c<u;c+=1)Array.isArray(i[c])&&dw(t,"nested arrays are not supported inside keys"),"object"==typeof i&&"[object Object]"===Jb(i[c])&&(i[c]="[object Object]");if("object"==typeof i&&"[object Object]"===Jb(i)&&(i="[object Object]"),i=String(i),null===e&&(e={}),"tag:yaml.org,2002:merge"===n)if(Array.isArray(a))for(c=0,u=a.length;c<u;c+=1)mw(t,e,a[c],o);else mw(t,e,a,o);else t.json||iy.call(o,i)||!iy.call(e,i)||(t.line=r||t.line,t.lineStart=s||t.lineStart,t.position=l||t.position,dw(t,"duplicated mapping key")),lw(e,i,a),delete o[i];return e}function _w(t){var e=t.input.charCodeAt(t.position);10===e?t.position++:13===e?(t.position++,10===t.input.charCodeAt(t.position)&&t.position++):dw(t,"a line break is expected"),t.line+=1,t.lineStart=t.position,t.firstTabInLine=-1}function gw(t,e,o){for(var n=0,i=t.input.charCodeAt(t.position);0!==i;){for(;tw(i);)9===i&&-1===t.firstTabInLine&&(t.firstTabInLine=t.position),i=t.input.charCodeAt(++t.position);if(e&&35===i)do{i=t.input.charCodeAt(++t.position)}while(10!==i&&13!==i&&0!==i);if(!Qb(i))break;for(_w(t),i=t.input.charCodeAt(t.position),n++,t.lineIndent=0;32===i;)t.lineIndent++,i=t.input.charCodeAt(++t.position)}return-1!==o&&0!==n&&t.lineIndent<o&&hw(t,"deficient indentation"),n}function vw(t){var e=t.position,o=t.input.charCodeAt(e);return!(45!==o&&46!==o||o!==t.input.charCodeAt(e+1)||o!==t.input.charCodeAt(e+2)||(e+=3,0!==(o=t.input.charCodeAt(e))&&!ew(o)))}function yw(t,e){1===e?t.result+=" ":e>1&&(t.result+=Ev.repeat("\n",e-1))}function bw(t,e){var o,n,i=t.tag,a=t.anchor,r=[],s=!1;if(-1!==t.firstTabInLine)return!1;for(null!==t.anchor&&(t.anchorMap[t.anchor]=r),n=t.input.charCodeAt(t.position);0!==n&&(-1!==t.firstTabInLine&&(t.position=t.firstTabInLine,dw(t,"tab characters must not be used in indentation")),45===n)&&ew(t.input.charCodeAt(t.position+1));)if(s=!0,t.position++,gw(t,!0,-1)&&t.lineIndent<=e)r.push(null),n=t.input.charCodeAt(t.position);else if(o=t.line,Cw(t,e,sy,!1,!0),r.push(t.result),gw(t,!0,-1),n=t.input.charCodeAt(t.position),(t.line===o||t.lineIndent>e)&&0!==n)dw(t,"bad indentation of a sequence entry");else if(t.lineIndent<e)break;return!!s&&(t.tag=i,t.anchor=a,t.kind="sequence",t.result=r,!0)}function ww(t){var e,o,n,i=!1,a=!1,r=t.input.charCodeAt(t.position);if(33!==r)return!1;if(null!==t.tag&&dw(t,"duplication of a tag property"),60===(r=t.input.charCodeAt(++t.position))?(i=!0,r=t.input.charCodeAt(++t.position)):33===r?(a=!0,o="!!",r=t.input.charCodeAt(++t.position)):o="!",e=t.position,i){do{r=t.input.charCodeAt(++t.position)}while(0!==r&&62!==r);t.position<t.length?(n=t.input.slice(e,t.position),r=t.input.charCodeAt(++t.position)):dw(t,"unexpected end of the stream within a verbatim tag")}else{for(;0!==r&&!ew(r);)33===r&&(a?dw(t,"tag suffix cannot contain exclamation marks"):(o=t.input.slice(e-1,t.position+1),fy.test(o)||dw(t,"named tag handle cannot contain such characters"),a=!0,e=t.position+1)),r=t.input.charCodeAt(++t.position);n=t.input.slice(e,t.position),my.test(n)&&dw(t,"tag suffix cannot contain flow indicator characters")}n&&!_y.test(n)&&dw(t,"tag name cannot contain such characters: "+n);try{n=decodeURIComponent(n)}catch(s){dw(t,"tag name is malformed: "+n)}return i?t.tag=n:iy.call(t.tagMap,o)?t.tag=t.tagMap[o]+n:"!"===o?t.tag="!"+n:"!!"===o?t.tag="tag:yaml.org,2002:"+n:dw(t,'undeclared tag handle "'+o+'"'),!0}function kw(t){var e,o=t.input.charCodeAt(t.position);if(38!==o)return!1;for(null!==t.anchor&&dw(t,"duplication of an anchor property"),o=t.input.charCodeAt(++t.position),e=t.position;0!==o&&!ew(o)&&!ow(o);)o=t.input.charCodeAt(++t.position);return t.position===e&&dw(t,"name of an anchor node must contain at least one character"),t.anchor=t.input.slice(e,t.position),!0}function Cw(t,e,o,n,i){var a,r,s,l,c,u,d,h,p,m=1,f=!1,_=!1;if(null!==t.listener&&t.listener("open",t),t.tag=null,t.anchor=null,t.kind=null,t.result=null,a=r=s=ly===o||sy===o,n&&gw(t,!0,-1)&&(f=!0,t.lineIndent>e?m=1:t.lineIndent===e?m=0:t.lineIndent<e&&(m=-1)),1===m)for(;ww(t)||kw(t);)gw(t,!0,-1)?(f=!0,s=a,t.lineIndent>e?m=1:t.lineIndent===e?m=0:t.lineIndent<e&&(m=-1)):s=!1;if(s&&(s=f||i),1!==m&&ly!==o||(h=ay===o||ry===o?e:e+1,p=t.position-t.lineStart,1===m?s&&(bw(t,p)||function(t,e,o){var n,i,a,r,s,l,c,u=t.tag,d=t.anchor,h={},p=Object.create(null),m=null,f=null,_=null,g=!1,v=!1;if(-1!==t.firstTabInLine)return!1;for(null!==t.anchor&&(t.anchorMap[t.anchor]=h),c=t.input.charCodeAt(t.position);0!==c;){if(g||-1===t.firstTabInLine||(t.position=t.firstTabInLine,dw(t,"tab characters must not be used in indentation")),n=t.input.charCodeAt(t.position+1),a=t.line,63!==c&&58!==c||!ew(n)){if(r=t.line,s=t.lineStart,l=t.position,!Cw(t,o,ry,!1,!0))break;if(t.line===a){for(c=t.input.charCodeAt(t.position);tw(c);)c=t.input.charCodeAt(++t.position);if(58===c)ew(c=t.input.charCodeAt(++t.position))||dw(t,"a whitespace character is expected after the key-value separator within a block mapping"),g&&(fw(t,h,p,m,f,null,r,s,l),m=f=_=null),v=!0,g=!1,i=!1,m=t.tag,f=t.result;else{if(!v)return t.tag=u,t.anchor=d,!0;dw(t,"can not read an implicit mapping pair; a colon is missed")}}else{if(!v)return t.tag=u,t.anchor=d,!0;dw(t,"can not read a block mapping entry; a multiline key may not be an implicit key")}}else 63===c?(g&&(fw(t,h,p,m,f,null,r,s,l),m=f=_=null),v=!0,g=!0,i=!0):g?(g=!1,i=!0):dw(t,"incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"),t.position+=1,c=n;if((t.line===a||t.lineIndent>e)&&(g&&(r=t.line,s=t.lineStart,l=t.position),Cw(t,e,ly,!0,i)&&(g?f=t.result:_=t.result),g||(fw(t,h,p,m,f,_,r,s,l),m=f=_=null),gw(t,!0,-1),c=t.input.charCodeAt(t.position)),(t.line===a||t.lineIndent>e)&&0!==c)dw(t,"bad indentation of a mapping entry");else if(t.lineIndent<e)break}return g&&fw(t,h,p,m,f,null,r,s,l),v&&(t.tag=u,t.anchor=d,t.kind="mapping",t.result=h),v}(t,p,h))||function(t,e){var o,n,i,a,r,s,l,c,u,d,h,p=!0,m=t.tag,f=t.anchor,_=Object.create(null),g=t.input.charCodeAt(t.position);if(91===g)r=93,c=!1,a=[];else{if(123!==g)return!1;r=125,c=!0,a={}}for(null!==t.anchor&&(t.anchorMap[t.anchor]=a),g=t.input.charCodeAt(++t.position);0!==g;){if(gw(t,!0,e),(g=t.input.charCodeAt(t.position))===r)return t.position++,t.tag=m,t.anchor=f,t.kind=c?"mapping":"sequence",t.result=a,!0;p?44===g&&dw(t,"expected the node content, but found ','"):dw(t,"missed comma between flow collection entries"),h=null,s=l=!1,63===g&&ew(t.input.charCodeAt(t.position+1))&&(s=l=!0,t.position++,gw(t,!0,e)),o=t.line,n=t.lineStart,i=t.position,Cw(t,e,ay,!1,!0),d=t.tag,u=t.result,gw(t,!0,e),g=t.input.charCodeAt(t.position),!l&&t.line!==o||58!==g||(s=!0,g=t.input.charCodeAt(++t.position),gw(t,!0,e),Cw(t,e,ay,!1,!0),h=t.result),c?fw(t,a,_,d,u,h,o,n,i):s?a.push(fw(t,null,_,d,u,h,o,n,i)):a.push(u),gw(t,!0,e),44===(g=t.input.charCodeAt(t.position))?(p=!0,g=t.input.charCodeAt(++t.position)):p=!1}dw(t,"unexpected end of the stream within a flow collection")}(t,h)?_=!0:(r&&function(t,e){var o,n,i,a=cy,r=!1,s=!1,l=e,c=0,u=!1,d=t.input.charCodeAt(t.position);if(124===d)n=!1;else{if(62!==d)return!1;n=!0}for(t.kind="scalar",t.result="";0!==d;)if(43===(d=t.input.charCodeAt(++t.position))||45===d)cy===a?a=43===d?dy:uy:dw(t,"repeat of a chomping mode identifier");else{if(!((i=aw(d))>=0))break;0===i?dw(t,"bad explicit indentation width of a block scalar; it cannot be less than one"):s?dw(t,"repeat of an indentation width identifier"):(l=e+i-1,s=!0)}if(tw(d)){do{d=t.input.charCodeAt(++t.position)}while(tw(d));if(35===d)do{d=t.input.charCodeAt(++t.position)}while(!Qb(d)&&0!==d)}for(;0!==d;){for(_w(t),t.lineIndent=0,d=t.input.charCodeAt(t.position);(!s||t.lineIndent<l)&&32===d;)t.lineIndent++,d=t.input.charCodeAt(++t.position);if(!s&&t.lineIndent>l&&(l=t.lineIndent),Qb(d))c++;else{if(t.lineIndent<l){a===dy?t.result+=Ev.repeat("\n",r?1+c:c):a===cy&&r&&(t.result+="\n");break}for(n?tw(d)?(u=!0,t.result+=Ev.repeat("\n",r?1+c:c)):u?(u=!1,t.result+=Ev.repeat("\n",c+1)):0===c?r&&(t.result+=" "):t.result+=Ev.repeat("\n",c):t.result+=Ev.repeat("\n",r?1+c:c),r=!0,s=!0,c=0,o=t.position;!Qb(d)&&0!==d;)d=t.input.charCodeAt(++t.position);pw(t,o,t.position,!1)}}return!0}(t,h)||function(t,e){var o,n,i=t.input.charCodeAt(t.position);if(39!==i)return!1;for(t.kind="scalar",t.result="",t.position++,o=n=t.position;0!==(i=t.input.charCodeAt(t.position));)if(39===i){if(pw(t,o,t.position,!0),39!==(i=t.input.charCodeAt(++t.position)))return!0;o=t.position,t.position++,n=t.position}else Qb(i)?(pw(t,o,n,!0),yw(t,gw(t,!1,e)),o=n=t.position):t.position===t.lineStart&&vw(t)?dw(t,"unexpected end of the document within a single quoted scalar"):(t.position++,n=t.position);dw(t,"unexpected end of the stream within a single quoted scalar")}(t,h)||function(t,e){var o,n,i,a,r,s=t.input.charCodeAt(t.position);if(34!==s)return!1;for(t.kind="scalar",t.result="",t.position++,o=n=t.position;0!==(s=t.input.charCodeAt(t.position));){if(34===s)return pw(t,o,t.position,!0),t.position++,!0;if(92===s){if(pw(t,o,t.position,!0),Qb(s=t.input.charCodeAt(++t.position)))gw(t,!1,e);else if(s<256&&gy[s])t.result+=vy[s],t.position++;else if((r=iw(s))>0){for(i=r,a=0;i>0;i--)(r=nw(s=t.input.charCodeAt(++t.position)))>=0?a=(a<<4)+r:dw(t,"expected hexadecimal character");t.result+=sw(a),t.position++}else dw(t,"unknown escape sequence");o=n=t.position}else Qb(s)?(pw(t,o,n,!0),yw(t,gw(t,!1,e)),o=n=t.position):t.position===t.lineStart&&vw(t)?dw(t,"unexpected end of the document within a double quoted scalar"):(t.position++,n=t.position)}dw(t,"unexpected end of the stream within a double quoted scalar")}(t,h)?_=!0:!function(t){var e,o,n=t.input.charCodeAt(t.position);if(42!==n)return!1;for(n=t.input.charCodeAt(++t.position),e=t.position;0!==n&&!ew(n)&&!ow(n);)n=t.input.charCodeAt(++t.position);return t.position===e&&dw(t,"name of an alias node must contain at least one character"),o=t.input.slice(e,t.position),iy.call(t.anchorMap,o)||dw(t,'unidentified alias "'+o+'"'),t.result=t.anchorMap[o],gw(t,!0,-1),!0}(t)?function(t,e,o){var n,i,a,r,s,l,c,u=t.kind,d=t.result,h=t.input.charCodeAt(t.position);if(ew(h)||ow(h)||35===h||38===h||42===h||33===h||124===h||62===h||39===h||34===h||37===h||64===h||96===h)return!1;if((63===h||45===h)&&(ew(n=t.input.charCodeAt(t.position+1))||o&&ow(n)))return!1;for(t.kind="scalar",t.result="",i=a=t.position,r=!1;0!==h;){if(58===h){if(ew(n=t.input.charCodeAt(t.position+1))||o&&ow(n))break}else if(35===h){if(ew(t.input.charCodeAt(t.position-1)))break}else{if(t.position===t.lineStart&&vw(t)||o&&ow(h))break;if(Qb(h)){if(s=t.line,l=t.lineStart,c=t.lineIndent,gw(t,!1,-1),t.lineIndent>=e){r=!0,h=t.input.charCodeAt(t.position);continue}t.position=a,t.line=s,t.lineStart=l,t.lineIndent=c;break}}r&&(pw(t,i,a,!1),yw(t,t.line-s),i=a=t.position,r=!1),tw(h)||(a=t.position+1),h=t.input.charCodeAt(++t.position)}return pw(t,i,a,!1),!!t.result||(t.kind=u,t.result=d,!1)}(t,h,ay===o)&&(_=!0,null===t.tag&&(t.tag="?")):(_=!0,null===t.tag&&null===t.anchor||dw(t,"alias node should not have any properties")),null!==t.anchor&&(t.anchorMap[t.anchor]=t.result)):0===m&&(_=s&&bw(t,p))),null===t.tag)null!==t.anchor&&(t.anchorMap[t.anchor]=t.result);else if("?"===t.tag){for(null!==t.result&&"scalar"!==t.kind&&dw(t,'unacceptable node kind for !<?> tag; it should be "scalar", not "'+t.kind+'"'),l=0,c=t.implicitTypes.length;l<c;l+=1)if((d=t.implicitTypes[l]).resolve(t.result)){t.result=d.construct(t.result),t.tag=d.tag,null!==t.anchor&&(t.anchorMap[t.anchor]=t.result);break}}else if("!"!==t.tag){if(iy.call(t.typeMap[t.kind||"fallback"],t.tag))d=t.typeMap[t.kind||"fallback"][t.tag];else for(d=null,l=0,c=(u=t.typeMap.multi[t.kind||"fallback"]).length;l<c;l+=1)if(t.tag.slice(0,u[l].tag.length)===u[l].tag){d=u[l];break}d||dw(t,"unknown tag !<"+t.tag+">"),null!==t.result&&d.kind!==t.kind&&dw(t,"unacceptable node kind for !<"+t.tag+'> tag; it should be "'+d.kind+'", not "'+t.kind+'"'),d.resolve(t.result,t.tag)?(t.result=d.construct(t.result,t.tag),null!==t.anchor&&(t.anchorMap[t.anchor]=t.result)):dw(t,"cannot resolve a node with !<"+t.tag+"> explicit tag")}return null!==t.listener&&t.listener("close",t),null!==t.tag||null!==t.anchor||_}function $w(t){var e,o,n,i,a=t.position,r=!1;for(t.version=null,t.checkLineBreaks=t.legacy,t.tagMap=Object.create(null),t.anchorMap=Object.create(null);0!==(i=t.input.charCodeAt(t.position))&&(gw(t,!0,-1),i=t.input.charCodeAt(t.position),!(t.lineIndent>0||37!==i));){for(r=!0,i=t.input.charCodeAt(++t.position),e=t.position;0!==i&&!ew(i);)i=t.input.charCodeAt(++t.position);for(n=[],(o=t.input.slice(e,t.position)).length<1&&dw(t,"directive name must not be less than one character in length");0!==i;){for(;tw(i);)i=t.input.charCodeAt(++t.position);if(35===i){do{i=t.input.charCodeAt(++t.position)}while(0!==i&&!Qb(i));break}if(Qb(i))break;for(e=t.position;0!==i&&!ew(i);)i=t.input.charCodeAt(++t.position);n.push(t.input.slice(e,t.position))}0!==i&&_w(t),iy.call(by,o)?by[o](t,o,n):hw(t,'unknown document directive "'+o+'"')}gw(t,!0,-1),0===t.lineIndent&&45===t.input.charCodeAt(t.position)&&45===t.input.charCodeAt(t.position+1)&&45===t.input.charCodeAt(t.position+2)?(t.position+=3,gw(t,!0,-1)):r&&dw(t,"directives end mark is expected"),Cw(t,t.lineIndent-1,ly,!1,!0),gw(t,!0,-1),t.checkLineBreaks&&py.test(t.input.slice(a,t.position))&&hw(t,"non-ASCII line breaks are interpreted as content"),t.documents.push(t.result),t.position===t.lineStart&&vw(t)?46===t.input.charCodeAt(t.position)&&(t.position+=3,gw(t,!0,-1)):t.position<t.length-1&&dw(t,"end of the stream or a document separator is expected")}function Ew(t,e){e=e||{},0!==(t=String(t)).length&&(10!==t.charCodeAt(t.length-1)&&13!==t.charCodeAt(t.length-1)&&(t+="\n"),65279===t.charCodeAt(0)&&(t=t.slice(1)));var o=new cw(t,e),n=t.indexOf("\0");for(-1!==n&&(o.position=n,dw(o,"null byte is not allowed in input")),o.input+="\0";32===o.input.charCodeAt(o.position);)o.lineIndent+=1,o.position+=1;for(;o.position<o.length-1;)$w(o);return o.documents}function xw(t,e,o){null!==e&&"object"==typeof e&&void 0===o&&(o=e,e=null);var n=Ew(t,o);if("function"!=typeof e)return n;for(var i=0,a=n.length;i<a;i+=1)e(n[i])}function Aw(t,e){var o=Ew(t,e);if(0!==o.length){if(1===o.length)return o[0];throw new xv("expected a single document in the stream, but found more")}}function Sw(t){var e,o,n=t.toString(16).toUpperCase();if(t<=255)e="x",o=2;else if(t<=65535)e="u",o=4;else{if(!(t<=4294967295))throw new xv("code point within a string may not be greater than 0xFFFFFFFF");e="U",o=8}return"\\"+e+Ev.repeat("0",o-n.length)+n}function Tw(t){this.schema=t.schema||ny,this.indent=Math.max(1,t.indent||2),this.noArrayIndent=t.noArrayIndent||!1,this.skipInvalid=t.skipInvalid||!1,this.flowLevel=Ev.isNothing(t.flowLevel)?-1:t.flowLevel,this.styleMap=function(t,e){var o,n,i,a,r,s,l;if(null===e)return{};for(o={},i=0,a=(n=Object.keys(e)).length;i<a;i+=1)r=n[i],s=String(e[r]),"!!"===r.slice(0,2)&&(r="tag:yaml.org,2002:"+r.slice(2)),(l=t.compiledTypeMap.fallback[r])&&Cy.call(l.styleAliases,s)&&(s=l.styleAliases[s]),o[r]=s;return o}(this.schema,t.styles||null),this.sortKeys=t.sortKeys||!1,this.lineWidth=t.lineWidth||80,this.noRefs=t.noRefs||!1,this.noCompatMode=t.noCompatMode||!1,this.condenseFlow=t.condenseFlow||!1,this.quotingType='"'===t.quotingType?Qy:Jy,this.forceQuotes=t.forceQuotes||!1,this.replacer="function"==typeof t.replacer?t.replacer:null,this.implicitTypes=this.schema.compiledImplicit,this.explicitTypes=this.schema.compiledExplicit,this.tag=null,this.result="",this.duplicates=[],this.usedDuplicates=null}function zw(t,e){for(var o,n=Ev.repeat(" ",e),i=0,a=-1,r="",s=t.length;i<s;)-1===(a=t.indexOf("\n",i))?(o=t.slice(i),i=s):(o=t.slice(i,a+1),i=a+1),o.length&&"\n"!==o&&(r+=n),r+=o;return r}function Mw(t,e){return"\n"+Ev.repeat(" ",t.indent*e)}function Iw(t){return t===Sy||t===Ey}function Pw(t){return 32<=t&&t<=126||161<=t&&t<=55295&&8232!==t&&8233!==t||57344<=t&&t<=65533&&t!==$y||65536<=t&&t<=1114111}function jw(t){return Pw(t)&&t!==$y&&t!==Ay&&t!==xy}function Nw(t,e,o){var n=jw(t),i=n&&!Iw(t);return(o?n:n&&t!==Oy&&t!==Vy&&t!==Fy&&t!==Gy&&t!==Yy)&&t!==My&&!(e===Dy&&!i)||jw(e)&&!Iw(e)&&t===My||e===Dy&&i}function Ow(t,e){var o,n=t.charCodeAt(e);return n>=55296&&n<=56319&&e+1<t.length&&(o=t.charCodeAt(e+1))>=56320&&o<=57343?1024*(n-55296)+o-56320+65536:n}function Bw(t){return/^\n* /.test(t)}function Dw(t,e,o,n,i,a,r,s){var l,c=0,u=null,d=!1,h=!1,p=-1!==n,m=-1,f=function(t){return Pw(t)&&t!==$y&&!Iw(t)&&t!==By&&t!==Ry&&t!==Dy&&t!==Oy&&t!==Vy&&t!==Fy&&t!==Gy&&t!==Yy&&t!==My&&t!==Py&&t!==Ny&&t!==Ty&&t!==qy&&t!==Hy&&t!==Ly&&t!==jy&&t!==zy&&t!==Iy&&t!==Uy&&t!==Ky}(Ow(t,0))&&function(t){return!Iw(t)&&t!==Dy}(Ow(t,t.length-1));if(e||r)for(l=0;l<t.length;c>=65536?l+=2:l++){if(!Pw(c=Ow(t,l)))return ib;f=f&&Nw(c,u,s),u=c}else{for(l=0;l<t.length;c>=65536?l+=2:l++){if((c=Ow(t,l))===xy)d=!0,p&&(h=h||l-m-1>n&&" "!==t[m+1],m=l);else if(!Pw(c))return ib;f=f&&Nw(c,u,s),u=c}h=h||p&&l-m-1>n&&" "!==t[m+1]}return d||h?o>9&&Bw(t)?ib:r?a===Qy?ib:eb:h?nb:ob:!f||r||i(t)?a===Qy?ib:eb:tb}function Hw(t,e,o,n,i){t.dump=function(){if(0===e.length)return t.quotingType===Qy?'""':"''";if(!t.noCompatMode&&(-1!==Xy.indexOf(e)||Zy.test(e)))return t.quotingType===Qy?'"'+e+'"':"'"+e+"'";var a=t.indent*Math.max(1,o),r=-1===t.lineWidth?-1:Math.max(Math.min(t.lineWidth,40),t.lineWidth-a),s=n||t.flowLevel>-1&&o>=t.flowLevel;switch(Dw(e,s,t.indent,r,function(e){return function(t,e){var o,n;for(o=0,n=t.implicitTypes.length;o<n;o+=1)if(t.implicitTypes[o].resolve(e))return!0;return!1}(t,e)},t.quotingType,t.forceQuotes&&!n,i)){case tb:return e;case eb:return"'"+e.replace(/'/g,"''")+"'";case ob:return"|"+Lw(e,t.indent)+Rw(zw(e,a));case nb:return">"+Lw(e,t.indent)+Rw(zw(function(t,e){var o,n,i=/(\n+)([^\n]*)/g,a=(s=t.indexOf("\n"),s=-1!==s?s:t.length,i.lastIndex=s,Uw(t.slice(0,s),e)),r="\n"===t[0]||" "===t[0];var s;for(;n=i.exec(t);){var l=n[1],c=n[2];o=" "===c[0],a+=l+(r||o||""===c?"":"\n")+Uw(c,e),r=o}return a}(e,r),a));case ib:return'"'+function(t){for(var e,o="",n=0,i=0;i<t.length;n>=65536?i+=2:i++)n=Ow(t,i),!(e=Wy[n])&&Pw(n)?(o+=t[i],n>=65536&&(o+=t[i+1])):o+=e||Sw(n);return o}(e)+'"';default:throw new xv("impossible error: invalid scalar style")}}()}function Lw(t,e){var o=Bw(t)?String(e):"",n="\n"===t[t.length-1];return o+(!n||"\n"!==t[t.length-2]&&"\n"!==t?n?"":"-":"+")+"\n"}function Rw(t){return"\n"===t[t.length-1]?t.slice(0,-1):t}function Uw(t,e){if(""===t||" "===t[0])return t;for(var o,n,i=/ [^ ]/g,a=0,r=0,s=0,l="";o=i.exec(t);)(s=o.index)-a>e&&(n=r>a?r:s,l+="\n"+t.slice(a,n),a=n+1),r=s;return l+="\n",t.length-a>e&&r>a?l+=t.slice(a,r)+"\n"+t.slice(r+1):l+=t.slice(a),l.slice(1)}function Vw(t,e,o,n){var i,a,r,s="",l=t.tag;for(i=0,a=o.length;i<a;i+=1)r=o[i],t.replacer&&(r=t.replacer.call(o,String(i),r)),(Kw(t,e+1,r,!0,!0,!1,!0)||void 0===r&&Kw(t,e+1,null,!0,!0,!1,!0))&&(n&&""===s||(s+=Mw(t,e)),t.dump&&xy===t.dump.charCodeAt(0)?s+="-":s+="- ",s+=t.dump);t.tag=l,t.dump=s||"[]"}function Fw(t,e,o){var n,i,a,r,s,l=o?t.explicitTypes:t.implicitTypes;for(i=0,a=l.length;i<a;i+=1)if(((r=l[i]).instanceOf||r.predicate)&&(!r.instanceOf||"object"==typeof e&&e instanceof r.instanceOf)&&(!r.predicate||r.predicate(e))){if(o?r.multi&&r.representName?t.tag=r.representName(e):t.tag=r.tag:t.tag="?",r.represent){if(s=t.styleMap[r.tag]||r.defaultStyle,"[object Function]"===ky.call(r.represent))n=r.represent(e,s);else{if(!Cy.call(r.represent,s))throw new xv("!<"+r.tag+'> tag resolver accepts not "'+s+'" style');n=r.represent[s](e,s)}t.dump=n}return!0}return!1}function Kw(t,e,o,n,i,a,r){t.tag=null,t.dump=o,Fw(t,o,!1)||Fw(t,o,!0);var s,l=ky.call(t.dump),c=n;n&&(n=t.flowLevel<0||t.flowLevel>e);var u,d,h="[object Object]"===l||"[object Array]"===l;if(h&&(d=-1!==(u=t.duplicates.indexOf(o))),(null!==t.tag&&"?"!==t.tag||d||2!==t.indent&&e>0)&&(i=!1),d&&t.usedDuplicates[u])t.dump="*ref_"+u;else{if(h&&d&&!t.usedDuplicates[u]&&(t.usedDuplicates[u]=!0),"[object Object]"===l)n&&0!==Object.keys(t.dump).length?(!function(t,e,o,n){var i,a,r,s,l,c,u="",d=t.tag,h=Object.keys(o);if(!0===t.sortKeys)h.sort();else if("function"==typeof t.sortKeys)h.sort(t.sortKeys);else if(t.sortKeys)throw new xv("sortKeys must be a boolean or a function");for(i=0,a=h.length;i<a;i+=1)c="",n&&""===u||(c+=Mw(t,e)),s=o[r=h[i]],t.replacer&&(s=t.replacer.call(o,r,s)),Kw(t,e+1,r,!0,!0,!0)&&((l=null!==t.tag&&"?"!==t.tag||t.dump&&t.dump.length>1024)&&(t.dump&&xy===t.dump.charCodeAt(0)?c+="?":c+="? "),c+=t.dump,l&&(c+=Mw(t,e)),Kw(t,e+1,s,!0,l)&&(t.dump&&xy===t.dump.charCodeAt(0)?c+=":":c+=": ",u+=c+=t.dump));t.tag=d,t.dump=u||"{}"}(t,e,t.dump,i),d&&(t.dump="&ref_"+u+t.dump)):(!function(t,e,o){var n,i,a,r,s,l="",c=t.tag,u=Object.keys(o);for(n=0,i=u.length;n<i;n+=1)s="",""!==l&&(s+=", "),t.condenseFlow&&(s+='"'),r=o[a=u[n]],t.replacer&&(r=t.replacer.call(o,a,r)),Kw(t,e,a,!1,!1)&&(t.dump.length>1024&&(s+="? "),s+=t.dump+(t.condenseFlow?'"':"")+":"+(t.condenseFlow?"":" "),Kw(t,e,r,!1,!1)&&(l+=s+=t.dump));t.tag=c,t.dump="{"+l+"}"}(t,e,t.dump),d&&(t.dump="&ref_"+u+" "+t.dump));else if("[object Array]"===l)n&&0!==t.dump.length?(t.noArrayIndent&&!r&&e>0?Vw(t,e-1,t.dump,i):Vw(t,e,t.dump,i),d&&(t.dump="&ref_"+u+t.dump)):(!function(t,e,o){var n,i,a,r="",s=t.tag;for(n=0,i=o.length;n<i;n+=1)a=o[n],t.replacer&&(a=t.replacer.call(o,String(n),a)),(Kw(t,e,a,!1,!1)||void 0===a&&Kw(t,e,null,!1,!1))&&(""!==r&&(r+=","+(t.condenseFlow?"":" ")),r+=t.dump);t.tag=s,t.dump="["+r+"]"}(t,e,t.dump),d&&(t.dump="&ref_"+u+" "+t.dump));else{if("[object String]"!==l){if("[object Undefined]"===l)return!1;if(t.skipInvalid)return!1;throw new xv("unacceptable kind of an object to dump "+l)}"?"!==t.tag&&Hw(t,t.dump,e,a,c)}null!==t.tag&&"?"!==t.tag&&(s=encodeURI("!"===t.tag[0]?t.tag.slice(1):t.tag).replace(/!/g,"%21"),s="!"===t.tag[0]?"!"+s:"tag:yaml.org,2002:"===s.slice(0,18)?"!!"+s.slice(18):"!<"+s+">",t.dump=s+" "+t.dump)}return!0}function Gw(t,e){var o,n,i=[],a=[];for(qw(t,i,a),o=0,n=a.length;o<n;o+=1)e.duplicates.push(i[a[o]]);e.usedDuplicates=new Array(n)}function qw(t,e,o){var n,i,a;if(null!==t&&"object"==typeof t)if(-1!==(i=e.indexOf(t)))-1===o.indexOf(i)&&o.push(i);else if(e.push(t),Array.isArray(t))for(i=0,a=t.length;i<a;i+=1)qw(t[i],e,o);else for(i=0,a=(n=Object.keys(t)).length;i<a;i+=1)qw(t[n[i]],e,o)}function Yw(t,e){var o=new Tw(e=e||{});o.noRefs||Gw(t,o);var n=t;return o.replacer&&(n=o.replacer.call({"":n},"",n)),Kw(o,0,n,!0,!0)?o.dump+"\n":""}function Ww(t,e){return function(){throw new Error("Function yaml."+t+" is removed in js-yaml 4. Use yaml."+e+" instead, which is now safe by default.")}}var Xw,Zw,Jw,Qw,tk,ek,ok,nk,ik=kt(()=>{for(Ev={isNothing:lb,isObject:cb,toArray:ub,repeat:hb,isNegativeZero:pb,extend:db},fb.prototype=Object.create(Error.prototype),fb.prototype.constructor=fb,fb.prototype.toString=function(t){return this.name+": "+mb(this,t)},xv=fb,Av=vb,Sv=["kind","multi","resolve","construct","instanceOf","predicate","represent","representName","defaultStyle","styleAliases"],Tv=["scalar","sequence","mapping"],zv=yb,wb.prototype.extend=function(t){var e=[],o=[];if(t instanceof zv)o.push(t);else if(Array.isArray(t))o=o.concat(t);else{if(!t||!Array.isArray(t.implicit)&&!Array.isArray(t.explicit))throw new xv("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");t.implicit&&(e=e.concat(t.implicit)),t.explicit&&(o=o.concat(t.explicit))}e.forEach(function(t){if(!(t instanceof zv))throw new xv("Specified list of YAML types (or a single Type object) contains a non-Type object.");if(t.loadKind&&"scalar"!==t.loadKind)throw new xv("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");if(t.multi)throw new xv("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.")}),o.forEach(function(t){if(!(t instanceof zv))throw new xv("Specified list of YAML types (or a single Type object) contains a non-Type object.")});var n=Object.create(wb.prototype);return n.implicit=(this.implicit||[]).concat(e),n.explicit=(this.explicit||[]).concat(o),n.compiledImplicit=bb(n,"implicit"),n.compiledExplicit=bb(n,"explicit"),n.compiledTypeMap=function(){var t,e,o={scalar:{},sequence:{},mapping:{},fallback:{},multi:{scalar:[],sequence:[],mapping:[],fallback:[]}};function n(t){t.multi?(o.multi[t.kind].push(t),o.multi.fallback.push(t)):o[t.kind][t.tag]=o.fallback[t.tag]=t}for(t=0,e=arguments.length;t<e;t+=1)arguments[t].forEach(n);return o}(n.compiledImplicit,n.compiledExplicit),n},Mv=wb,Iv=new zv("tag:yaml.org,2002:str",{kind:"scalar",construct:function(t){return null!==t?t:""}}),Pv=new zv("tag:yaml.org,2002:seq",{kind:"sequence",construct:function(t){return null!==t?t:[]}}),jv=new zv("tag:yaml.org,2002:map",{kind:"mapping",construct:function(t){return null!==t?t:{}}}),Nv=new Mv({explicit:[Iv,Pv,jv]}),Ov=new zv("tag:yaml.org,2002:null",{kind:"scalar",resolve:kb,construct:Cb,predicate:$b,represent:{canonical:function(){return"~"},lowercase:function(){return"null"},uppercase:function(){return"NULL"},camelcase:function(){return"Null"},empty:function(){return""}},defaultStyle:"lowercase"}),Bv=new zv("tag:yaml.org,2002:bool",{kind:"scalar",resolve:Eb,construct:xb,predicate:Ab,represent:{lowercase:function(t){return t?"true":"false"},uppercase:function(t){return t?"TRUE":"FALSE"},camelcase:function(t){return t?"True":"False"}},defaultStyle:"lowercase"}),Dv=new zv("tag:yaml.org,2002:int",{kind:"scalar",resolve:Mb,construct:Ib,predicate:Pb,represent:{binary:function(t){return t>=0?"0b"+t.toString(2):"-0b"+t.toString(2).slice(1)},octal:function(t){return t>=0?"0o"+t.toString(8):"-0o"+t.toString(8).slice(1)},decimal:function(t){return t.toString(10)},hexadecimal:function(t){return t>=0?"0x"+t.toString(16).toUpperCase():"-0x"+t.toString(16).toUpperCase().slice(1)}},defaultStyle:"decimal",styleAliases:{binary:[2,"bin"],octal:[8,"oct"],decimal:[10,"dec"],hexadecimal:[16,"hex"]}}),Hv=new RegExp("^(?:[-+]?(?:[0-9][0-9_]*)(?:\\.[0-9_]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9_]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"),Lv=/^[-+]?[0-9]+e/,Rv=new zv("tag:yaml.org,2002:float",{kind:"scalar",resolve:jb,construct:Nb,predicate:Bb,represent:Ob,defaultStyle:"lowercase"}),Uv=Nv.extend({implicit:[Ov,Bv,Dv,Rv]}),Vv=Uv,Fv=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"),Kv=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$"),Gv=new zv("tag:yaml.org,2002:timestamp",{kind:"scalar",resolve:Db,construct:Hb,instanceOf:Date,represent:Lb}),qv=new zv("tag:yaml.org,2002:merge",{kind:"scalar",resolve:Rb}),Yv="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=\n\r",Wv=new zv("tag:yaml.org,2002:binary",{kind:"scalar",resolve:Ub,construct:Vb,predicate:Kb,represent:Fb}),Xv=Object.prototype.hasOwnProperty,Zv=Object.prototype.toString,Jv=new zv("tag:yaml.org,2002:omap",{kind:"sequence",resolve:Gb,construct:qb}),Qv=Object.prototype.toString,ty=new zv("tag:yaml.org,2002:pairs",{kind:"sequence",resolve:Yb,construct:Wb}),ey=Object.prototype.hasOwnProperty,oy=new zv("tag:yaml.org,2002:set",{kind:"mapping",resolve:Xb,construct:Zb}),ny=Vv.extend({implicit:[Gv,qv],explicit:[Wv,Jv,ty,oy]}),iy=Object.prototype.hasOwnProperty,ay=1,ry=2,sy=3,ly=4,cy=1,uy=2,dy=3,hy=/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,py=/[\x85\u2028\u2029]/,my=/[,\[\]\{\}]/,fy=/^(?:!|!!|![a-z\-]+!)$/i,_y=/^(?:!|[^,\[\]\{\}])(?:%[0-9a-f]{2}|[0-9a-z\-#;\/\?:@&=\+\$,_\.!~\*'\(\)\[\]])*$/i,gy=new Array(256),vy=new Array(256),yy=0;yy<256;yy++)gy[yy]=rw(yy)?1:0,vy[yy]=rw(yy);by={YAML:function(t,e,o){var n,i,a;null!==t.version&&dw(t,"duplication of %YAML directive"),1!==o.length&&dw(t,"YAML directive accepts exactly one argument"),null===(n=/^([0-9]+)\.([0-9]+)$/.exec(o[0]))&&dw(t,"ill-formed argument of the YAML directive"),i=parseInt(n[1],10),a=parseInt(n[2],10),1!==i&&dw(t,"unacceptable YAML version of the document"),t.version=o[0],t.checkLineBreaks=a<2,1!==a&&2!==a&&hw(t,"unsupported YAML version of the document")},TAG:function(t,e,o){var n,i;2!==o.length&&dw(t,"TAG directive accepts exactly two arguments"),n=o[0],i=o[1],fy.test(n)||dw(t,"ill-formed tag handle (first argument) of the TAG directive"),iy.call(t.tagMap,n)&&dw(t,'there is a previously declared suffix for "'+n+'" tag handle'),_y.test(i)||dw(t,"ill-formed tag prefix (second argument) of the TAG directive");try{i=decodeURIComponent(i)}catch(a){dw(t,"tag prefix is malformed: "+i)}t.tagMap[n]=i}},wy={loadAll:xw,load:Aw},ky=Object.prototype.toString,Cy=Object.prototype.hasOwnProperty,$y=65279,Ey=9,xy=10,Ay=13,Sy=32,Ty=33,zy=34,My=35,Iy=37,Py=38,jy=39,Ny=42,Oy=44,By=45,Dy=58,Hy=61,Ly=62,Ry=63,Uy=64,Vy=91,Fy=93,Ky=96,Gy=123,qy=124,Yy=125,(Wy={})[0]="\\0",Wy[7]="\\a",Wy[8]="\\b",Wy[9]="\\t",Wy[10]="\\n",Wy[11]="\\v",Wy[12]="\\f",Wy[13]="\\r",Wy[27]="\\e",Wy[34]='\\"',Wy[92]="\\\\",Wy[133]="\\N",Wy[160]="\\_",Wy[8232]="\\L",Wy[8233]="\\P",Xy=["y","Y","yes","Yes","YES","on","On","ON","n","N","no","No","NO","off","Off","OFF"],Zy=/^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/,Jy=1,Qy=2,tb=1,eb=2,ob=3,nb=4,ib=5,ab=wy.load,rb={dump:Yw}.dump,Ww("safeLoad","load"),Ww("safeLoadAll","loadAll"),Ww("safeDump","dump")}),ak=kt(()=>{Xw=class extends Error{constructor(t,e,o){super(t),this.name="GUISupportError",this.warnings=e,this.errors=o}}}),rk=kt(()=>{ik(),Vt(),Oe(),pi(),ak(),ic(),Zw=class extends Nt{constructor(...t){super(...t),this._guiMode=!0,this._loading=!1}get yaml(){return this._yaml||(this._yaml=rb(this._config)),this._yaml||""}set yaml(t){this._yaml=t;try{this._config=ab(this.yaml),this._errors=void 0}catch(e){this._errors=[e.message]}this._setConfig()}get value(){return this._config}set value(t){this._config&&Po(t,this._config)||(this._config=t,this._yaml=void 0,this._errors=void 0,this._setConfig())}_setConfig(){var t;if(!this._errors)try{this._updateConfigElement()}catch(e){this._errors=[e.message]}ge(this,"config-changed",{config:this.value,error:null===(t=this._errors)||void 0===t?void 0:t.join(", "),guiModeAvailable:!(this.hasWarning||this.hasError||!1===this._guiSupported)})}get hasWarning(){return void 0!==this._warnings&&this._warnings.length>0}get hasError(){return void 0!==this._errors&&this._errors.length>0}get GUImode(){return this._guiMode}set GUImode(t){this._guiMode=t,ge(this,"GUImode-changed",{guiMode:t,guiModeAvailable:!(this.hasWarning||this.hasError||!1===this._guiSupported)})}toggleMode(){this.GUImode=!this.GUImode}focusYamlEditor(){var t,e;(null===(t=this._configElement)||void 0===t?void 0:t.focusYamlEditor)&&this._configElement.focusYamlEditor(),(null===(e=this._yamlEditor)||void 0===e?void 0:e.codemirror)&&this._yamlEditor.codemirror.focus()}async getConfigElement(){}get configElementType(){return this.value?this.value.type:void 0}render(){return J`
      <div class="wrapper">
        ${this.GUImode?J`
              <div class="gui-editor">
                ${this._loading?J`
                      <ha-circular-progress
                        active
                        alt="Loading"
                        class="center margin-bot"
                      ></ha-circular-progress>
                    `:this._configElement}
              </div>
            `:J`
              <div class="yaml-editor">
                <ha-code-editor
                  mode="yaml"
                  autofocus
                  .value=${this.yaml}
                  .error=${Boolean(this._errors)}
                  .rtl=${Mo(this.hass)}
                  @value-changed=${this._handleYAMLChanged}
                  @keydown=${this._ignoreKeydown}
                ></ha-code-editor>
              </div>
            `}
        ${!1===this._guiSupported&&this.configElementType?J`
              <div class="info">
                ${this.hass.localize("ui.errors.config.editor_not_available","type",this.configElementType)}
              </div>
            `:""}
        ${this.hasError?J`
              <div class="error">
                ${this.hass.localize("ui.errors.config.error_detected")}:
                <br />
                <ul>
                  ${this._errors.map(t=>J`<li>${t}</li>`)}
                </ul>
              </div>
            `:""}
        ${this.hasWarning?J`
              <ha-alert
                alert-type="warning"
                .title="${this.hass.localize("ui.errors.config.editor_not_supported")}:"
              >
                ${this._warnings.length>0&&void 0!==this._warnings[0]?J`
                      <ul>
                        ${this._warnings.map(t=>J`<li>${t}</li>`)}
                      </ul>
                    `:void 0}
                ${this.hass.localize("ui.errors.config.edit_in_yaml_supported")}
              </ha-alert>
            `:""}
      </div>
    `}updated(t){super.updated(t),this._configElement&&t.has("hass")&&(this._configElement.hass=this.hass),this._configElement&&"lovelace"in this._configElement&&t.has("lovelace")&&(this._configElement.lovelace=this.lovelace)}_handleUIConfigChanged(t){t.stopPropagation();const e=t.detail.config;this.value=e}_handleYAMLChanged(t){t.stopPropagation();const e=t.detail.value;e!==this.yaml&&(this.yaml=e)}async _updateConfigElement(){var t=this;if(!t.value)return;let e;try{if(t._errors=void 0,t._warnings=void 0,t._configElementType!==t.configElementType){if(t._guiSupported=void 0,t._configElement=void 0,!t.configElementType)throw new Error(t.hass.localize("ui.errors.config.no_type_provided"));t._configElementType=t.configElementType,t._loading=!0,e=await t.getConfigElement(),e&&(e.hass=t.hass,"lovelace"in e&&(e.lovelace=t.lovelace),e.addEventListener("config-changed",e=>t._handleUIConfigChanged(e)),t._configElement=e,t._guiSupported=!0)}if(t._configElement)try{t._configElement.setConfig(t.value)}catch(n){const e=Ao(t.hass,n);throw new Xw("Config is not supported",e.warnings,e.errors)}else t.GUImode=!1}catch(n){var o;if(n instanceof Xw)t._warnings=null!==(o=n.warnings)&&void 0!==o?o:[n.message],t._errors=n.errors||void 0;else t._errors=[n.message];t.GUImode=!1}finally{t._loading=!1}}_ignoreKeydown(t){t.stopPropagation()}static get styles(){return l`
      :host {
        display: flex;
      }
      .wrapper {
        width: 100%;
      }
      .gui-editor,
      .yaml-editor {
        padding: 8px 0px;
      }
      ha-code-editor {
        --code-mirror-max-height: calc(100vh - 245px);
      }
      .error,
      .warning,
      .info {
        word-break: break-word;
        margin-top: 8px;
      }
      .error {
        color: var(--error-color);
      }
      .warning {
        color: var(--warning-color);
      }
      .warning ul,
      .error ul {
        margin: 4px 0;
      }
      .warning li,
      .error li {
        white-space: pre-wrap;
      }
      ha-circular-progress {
        display: block;
        margin: auto;
      }
    `}},oc([Kt({attribute:!1})],Zw.prototype,"hass",void 0),oc([Kt({attribute:!1})],Zw.prototype,"lovelace",void 0),oc([ne()],Zw.prototype,"_yaml",void 0),oc([ne()],Zw.prototype,"_config",void 0),oc([ne()],Zw.prototype,"_configElement",void 0),oc([ne()],Zw.prototype,"_configElementType",void 0),oc([ne()],Zw.prototype,"_guiMode",void 0),oc([ne()],Zw.prototype,"_errors",void 0),oc([ne()],Zw.prototype,"_warnings",void 0),oc([ne()],Zw.prototype,"_guiSupported",void 0),oc([ne()],Zw.prototype,"_loading",void 0),oc([le("ha-code-editor")],Zw.prototype,"_yamlEditor",void 0)}),sk=kt(()=>{Oe(),mg(),rk(),ic(),Jw=class extends Zw{get configElementType(){var t;return null===(t=this.value)||void 0===t?void 0:t.type}async getConfigElement(){const t=await Qw(this.configElementType);if(t&&t.getConfigElement)return t.getConfigElement()}},Jw=oc([Bt("mushroom-chip-element-editor")],Jw),Qw=t=>customElements.get(ug(t))}),lk=/* @__PURE__ */$t({ConditionalChipEditor:()=>ek}),ck=kt(()=>{Vt(),Oe(),pi(),ec(),sk(),mg(),uv(),ic(),oe(),tk={ui_condition:{}},ek=class extends Nt{constructor(...t){super(...t),this._GUImode=!0,this._guiModeAvailable=!0,this._cardTab=!1,this._translations=new Ds(this)}setConfig(t){this._config=t}focusYamlEditor(){var t;null===(t=this._cardEditorEl)||void 0===t||t.focusYamlEditor()}render(){var t;if(!this.hass||!this._config)return et;const e=this._translations.localize;return J`
      <ha-tab-group @wa-tab-show=${this._selectTab}>
        <ha-tab-group-tab
          slot="nav"
          panel="conditions"
          .active=${!this._cardTab}
        >
          ${this.hass.localize("ui.panel.lovelace.editor.card.conditional.conditions")}
        </ha-tab-group-tab>
        <ha-tab-group-tab slot="nav" panel="chip" .active=${this._cardTab}>
          ${e("editor.chip.conditional.chip")}
        </ha-tab-group-tab>
      </ha-tab-group>
      ${this._cardTab?J`
            <div class="card">
              ${void 0!==(null===(t=this._config.chip)||void 0===t?void 0:t.type)?J`
                    <div class="card-options">
                      <ha-button
                        @click=${this._toggleMode}
                        .disabled=${!this._guiModeAvailable}
                        class="gui-mode-button"
                        appearance="plain"
                      >
                        ${this.hass.localize(!this._cardEditorEl||this._GUImode?"ui.panel.lovelace.editor.edit_card.show_code_editor":"ui.panel.lovelace.editor.edit_card.show_visual_editor")}
                      </ha-button>
                      <ha-button @click=${this._handleReplaceChip}
                        >${this.hass.localize("ui.panel.lovelace.editor.card.conditional.change_type")}</ha-button
                      >
                    </div>
                    <mushroom-chip-element-editor
                      class="editor"
                      .hass=${this.hass}
                      .value=${this._config.chip}
                      @config-changed=${this._handleChipChanged}
                      @GUImode-changed=${this._handleGUIModeChanged}
                    ></mushroom-chip-element-editor>
                  `:J`<ha-selector
                    .hass=${this.hass}
                    .label=${e("editor.chip.chip-picker.select")}
                    .value=${""}
                    .selector=${{select:{options:Fg.map(t=>({value:t,label:e(`editor.chip.chip-picker.types.${t}`)})),mode:"dropdown"}}}
                    @value-changed=${this._handleChipPicked}
                  ></ha-selector>`}
            </div>
          `:ai(this.hass.connection.haVersion,2027,1)?J`
              <ha-selector
                .hass=${this.hass}
                .selector=${tk}
                .value=${this._config.conditions}
                @value-changed=${this._conditionChanged}
              ></ha-selector>
            `:J`
              <ha-card-conditions-editor
                .hass=${this.hass}
                .conditions=${this._config.conditions}
                @value-changed=${this._conditionChanged}
              ></ha-card-conditions-editor>
            `}
    `}_selectTab(t){this._cardTab="chip"===t.detail.name}_toggleMode(){var t;null===(t=this._cardEditorEl)||void 0===t||t.toggleMode()}_setMode(t){this._GUImode=t,this._cardEditorEl&&(this._cardEditorEl.GUImode=t)}_handleGUIModeChanged(t){t.stopPropagation(),this._GUImode=t.detail.guiMode,this._guiModeAvailable=t.detail.guiModeAvailable}async _handleChipPicked(t){var e,o=this;const n=null!==(e=t.detail.value)&&void 0!==e?e:"";if(""===n)return;let i;const a=Qw(n);i=a&&a.getStubConfig?await a.getStubConfig(o.hass):{type:n},t.target.value="",t.stopPropagation(),o._config&&(o._setMode(!0),o._guiModeAvailable=!0,o._config=ee(ee({},o._config),{},{chip:i}),ge(o,"config-changed",{config:o._config}))}_handleChipChanged(t){t.stopPropagation(),this._config&&(this._config=ee(ee({},this._config),{},{chip:t.detail.config}),this._guiModeAvailable=t.detail.guiModeAvailable,ge(this,"config-changed",{config:this._config}))}_handleReplaceChip(){this._config&&(this._config=ee(ee({},this._config),{},{chip:void 0}),ge(this,"config-changed",{config:this._config}))}_conditionChanged(t){if(t.stopPropagation(),!this._config)return;const e=t.detail.value;this._config=ee(ee({},this._config),{},{conditions:e}),ge(this,"config-changed",{config:this._config})}static get styles(){return l`
      ha-tab-group-tab {
        flex: 1;
      }
      ha-tab-group-tab::part(base) {
        width: 100%;
        justify-content: center;
      }
      .card {
        margin-top: 8px;
        border: 1px solid var(--divider-color);
        padding: 12px;
      }
      .card ha-select {
        width: 100%;
        margin-top: 0px;
      }
      @media (max-width: 450px) {
        .card {
          margin: 8px -12px 0;
        }
      }
      .card .card-options {
        display: flex;
        justify-content: flex-end;
        width: 100%;
      }
      .gui-mode-button {
        margin-right: auto;
      }
    `}},oc([Kt({attribute:!1})],ek.prototype,"hass",void 0),oc([Kt({attribute:!1})],ek.prototype,"lovelace",void 0),oc([ne()],ek.prototype,"_config",void 0),oc([ne()],ek.prototype,"_GUImode",void 0),oc([ne()],ek.prototype,"_guiModeAvailable",void 0),oc([ne()],ek.prototype,"_cardTab",void 0),oc([le("mushroom-chip-element-editor")],ek.prototype,"_cardEditorEl",void 0),ek=oc([Bt(dg("conditional"))],ek)}),uk=kt(()=>{sb(),mg(),ok=ug("conditional"),nk=async()=>{if(customElements.get(ok))return;customElements.get("hui-conditional-base")||(await window.loadCardHelpers()).createCardElement({type:"conditional",card:{type:"button"},conditions:[]});const t=await wv("hui-conditional-base");customElements.get(ok)||customElements.define(ok,class extends t{static async getConfigElement(){return await Promise.resolve().then(()=>(ck(),lk)),document.createElement(dg("conditional"))}static async getStubConfig(){return{type:"conditional",conditions:[]}}setConfig(t){if(this.validateConfig(t),!t.chip)throw new Error("No chip configured");this._element=lg(t.chip)}})}});uk();var dk={aliceblue:[240,248,255],antiquewhite:[250,235,215],aqua:[0,255,255],aquamarine:[127,255,212],azure:[240,255,255],beige:[245,245,220],bisque:[255,228,196],black:[0,0,0],blanchedalmond:[255,235,205],blue:[0,0,255],blueviolet:[138,43,226],brown:[165,42,42],burlywood:[222,184,135],cadetblue:[95,158,160],chartreuse:[127,255,0],chocolate:[210,105,30],coral:[255,127,80],cornflowerblue:[100,149,237],cornsilk:[255,248,220],crimson:[220,20,60],cyan:[0,255,255],darkblue:[0,0,139],darkcyan:[0,139,139],darkgoldenrod:[184,134,11],darkgray:[169,169,169],darkgreen:[0,100,0],darkgrey:[169,169,169],darkkhaki:[189,183,107],darkmagenta:[139,0,139],darkolivegreen:[85,107,47],darkorange:[255,140,0],darkorchid:[153,50,204],darkred:[139,0,0],darksalmon:[233,150,122],darkseagreen:[143,188,143],darkslateblue:[72,61,139],darkslategray:[47,79,79],darkslategrey:[47,79,79],darkturquoise:[0,206,209],darkviolet:[148,0,211],deeppink:[255,20,147],deepskyblue:[0,191,255],dimgray:[105,105,105],dimgrey:[105,105,105],dodgerblue:[30,144,255],firebrick:[178,34,34],floralwhite:[255,250,240],forestgreen:[34,139,34],fuchsia:[255,0,255],gainsboro:[220,220,220],ghostwhite:[248,248,255],gold:[255,215,0],goldenrod:[218,165,32],gray:[128,128,128],green:[0,128,0],greenyellow:[173,255,47],grey:[128,128,128],honeydew:[240,255,240],hotpink:[255,105,180],indianred:[205,92,92],indigo:[75,0,130],ivory:[255,255,240],khaki:[240,230,140],lavender:[230,230,250],lavenderblush:[255,240,245],lawngreen:[124,252,0],lemonchiffon:[255,250,205],lightblue:[173,216,230],lightcoral:[240,128,128],lightcyan:[224,255,255],lightgoldenrodyellow:[250,250,210],lightgray:[211,211,211],lightgreen:[144,238,144],lightgrey:[211,211,211],lightpink:[255,182,193],lightsalmon:[255,160,122],lightseagreen:[32,178,170],lightskyblue:[135,206,250],lightslategray:[119,136,153],lightslategrey:[119,136,153],lightsteelblue:[176,196,222],lightyellow:[255,255,224],lime:[0,255,0],limegreen:[50,205,50],linen:[250,240,230],magenta:[255,0,255],maroon:[128,0,0],mediumaquamarine:[102,205,170],mediumblue:[0,0,205],mediumorchid:[186,85,211],mediumpurple:[147,112,219],mediumseagreen:[60,179,113],mediumslateblue:[123,104,238],mediumspringgreen:[0,250,154],mediumturquoise:[72,209,204],mediumvioletred:[199,21,133],midnightblue:[25,25,112],mintcream:[245,255,250],mistyrose:[255,228,225],moccasin:[255,228,181],navajowhite:[255,222,173],navy:[0,0,128],oldlace:[253,245,230],olive:[128,128,0],olivedrab:[107,142,35],orange:[255,165,0],orangered:[255,69,0],orchid:[218,112,214],palegoldenrod:[238,232,170],palegreen:[152,251,152],paleturquoise:[175,238,238],palevioletred:[219,112,147],papayawhip:[255,239,213],peachpuff:[255,218,185],peru:[205,133,63],pink:[255,192,203],plum:[221,160,221],powderblue:[176,224,230],purple:[128,0,128],rebeccapurple:[102,51,153],red:[255,0,0],rosybrown:[188,143,143],royalblue:[65,105,225],saddlebrown:[139,69,19],salmon:[250,128,114],sandybrown:[244,164,96],seagreen:[46,139,87],seashell:[255,245,238],sienna:[160,82,45],silver:[192,192,192],skyblue:[135,206,235],slateblue:[106,90,205],slategray:[112,128,144],slategrey:[112,128,144],snow:[255,250,250],springgreen:[0,255,127],steelblue:[70,130,180],tan:[210,180,140],teal:[0,128,128],thistle:[216,191,216],tomato:[255,99,71],turquoise:[64,224,208],violet:[238,130,238],wheat:[245,222,179],white:[255,255,255],whitesmoke:[245,245,245],yellow:[255,255,0],yellowgreen:[154,205,50]};for(const Rz in dk)Object.freeze(dk[Rz]);Object.freeze(dk);o_();var hk,pk,mk,fk=t=>{const e=Math.round(Math.min(Math.max(t,0),255)).toString(16);return 1===e.length?`0${e}`:e},_k=t=>`#${fk(t[0])}${fk(t[1])}${fk(t[2])}`;function gk(t){return null!=t.attributes.rgb_color?t.attributes.rgb_color:void 0}function vk(t){const e=(t=>{const[e,o,n]=t,i=Math.max(e,o,n),a=i-Math.min(e,o,n),r=a&&(i===e?(o-n)/a:i===o?2+(n-e)/a:4+(e-o)/a);return[60*(r<0?r+6:r),i&&a/i,i]})([t[0],t[1],t[2]]);return e[1]<.4&&(e[1]<.1?e[2]=225:e[1]=.4),(t=>{const[e,o,n]=t,i=t=>{const i=(t+e/60)%6;return n-n*o*Math.max(Math.min(i,4-i,1),0)};return[i(5),i(3),i(1)]})(e)}pi();var yk,bk,wk=kt(()=>{z_(),pk=`${hk=`${w_}-light-card`}-editor`,mk=["light"]}),kk=/* @__PURE__ */$t({LightChipEditor:()=>bk}),Ck=kt(()=>{Vt(),Oe(),pi(),D_(),tg(),eg(),__(),mg(),wk(),ic(),yk=[{name:"entity",selector:{entity:{domain:mk}}},V_,{name:"content_info",selector:{select:{options:d_,mode:"dropdown",translation_key:"info"}}},{type:"grid",name:"",schema:[{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},{name:"use_light_color",selector:{boolean:{}}}]},...S_()],bk=class extends Nt{constructor(...t){super(...t),this._translations=new U_(this,"card.light")}setConfig(t){this._config=t}render(){return this.hass&&this._config?J`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${yk}
        .computeLabel=${this._translations.computeLabel}
        .localizeValue=${this._translations.localizeValue}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `:et}_valueChanged(t){ge(this,"config-changed",{config:t.detail.value})}},oc([Kt({attribute:!1})],bk.prototype,"hass",void 0),oc([ne()],bk.prototype,"_config",void 0),bk=oc([Bt(dg("light"))],bk)});Vt(),Oe(),He(),Re(),pi(),__(),mg(),ic(),oe();var $k=class extends Nt{static async getConfigElement(){return await Promise.resolve().then(()=>(Ck(),kk)),document.createElement(dg("light"))}static async getStubConfig(t){return{type:"light",entity:Object.keys(t.states).filter(t=>"light"===t.split(".")[0])[0]}}setConfig(t){this._config=ee({tap_action:{action:"toggle"},hold_action:{action:"more-info"}},t)}_handleAction(t){jn(this,this.hass,this._config,t.detail.action)}render(){var t,e;if(!this.hass||!this._config||!this._config.entity)return et;const o=this._config.entity,n=this.hass.states[o];if(!n)return et;const i=y_(this.hass,n,this._config.name),a=this._config.icon,r=this.hass.formatEntityState(n),s=Go(n),l=gk(n),c={};l&&(null===(t=this._config)||void 0===t?void 0:t.use_light_color)&&(c["--color"]=`rgb(${vk(l).join(",")})`);const u=m_(null!==(e=this._config.content_info)&&void 0!==e?e:"state",i,r,n,this.hass);return J`
      <mushroom-chip
        ?rtl=${Mo(this.hass)}
        @action=${this._handleAction}
        .actionHandler=${Pn({hasHold:qn(this._config.hold_action),hasDoubleClick:qn(this._config.double_tap_action)})}
      >
        <ha-state-icon
          .hass=${this.hass}
          .stateObj=${n}
          .icon=${a}
          style=${fe(c)}
          class=${he({active:s})}
        ></ha-state-icon>
        ${u?J`<span>${u}</span>`:et}
      </mushroom-chip>
    `}static get styles(){return l`
      :host {
        --color: rgb(var(--rgb-state-light));
      }
      mushroom-chip {
        cursor: pointer;
      }
      ha-state-icon.active {
        color: var(--color);
      }
    `}};oc([Kt({attribute:!1})],$k.prototype,"hass",void 0),oc([ne()],$k.prototype,"_config",void 0),$k=oc([Bt(ug("light"))],$k);var Ek,xk,Ak=/* @__PURE__ */$t({AlarmControlPanelChipEditor:()=>xk}),Sk=kt(()=>{Vt(),Oe(),pi(),D_(),tg(),eg(),__(),mg(),M_(),ic(),Ek=[{name:"entity",selector:{entity:{domain:$_}}},V_,{name:"content_info",selector:{select:{options:d_,mode:"dropdown",translation_key:"info"}}},{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},...S_(["more-info","navigate","url","perform-action","assist","none"])],xk=class extends Nt{constructor(...t){super(...t),this._translations=new U_(this)}setConfig(t){this._config=t}render(){return this.hass&&this._config?J`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${Ek}
        .computeLabel=${this._translations.computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `:et}_valueChanged(t){ge(this,"config-changed",{config:t.detail.value})}},oc([Kt({attribute:!1})],xk.prototype,"hass",void 0),oc([ne()],xk.prototype,"_config",void 0),xk=oc([Bt(dg("alarm-control-panel"))],xk)});Vt(),Oe(),He(),Re(),pi(),s_(),gc(),__(),mg(),M_(),ic();var Tk=class extends Nt{static async getConfigElement(){return await Promise.resolve().then(()=>(Sk(),Ak)),document.createElement(dg("alarm-control-panel"))}static async getStubConfig(t){return{type:"alarm-control-panel",entity:Object.keys(t.states).filter(t=>$_.includes(t.split(".")[0]))[0]}}setConfig(t){this._config=t}_handleAction(t){jn(this,this.hass,this._config,t.detail.action)}render(){var t;if(!this.hass||!this._config||!this._config.entity)return et;const e=this._config.entity,o=this.hass.states[e];if(!o)return et;const n=y_(this.hass,o,this._config.name),i=this._config.icon,a=I_(o.state),r=P_(o.state),s=this.hass.formatEntityState(o),l={};a&&(l["--color"]=`rgb(${n_(a)})`);const c=m_(null!==(t=this._config.content_info)&&void 0!==t?t:"state",n,s,o,this.hass);return J`
      <mushroom-chip
        ?rtl=${Mo(this.hass)}
        @action=${this._handleAction}
        .actionHandler=${Pn({hasHold:qn(this._config.hold_action),hasDoubleClick:qn(this._config.double_tap_action)})}
      >
        <ha-state-icon
          .hass=${this.hass}
          .stateObj=${o}
          .icon=${i}
          style=${fe(l)}
          class=${he({pulse:r})}
        ></ha-state-icon>
        ${c?J`<span>${c}</span>`:et}
      </mushroom-chip>
    `}static get styles(){return l`
      mushroom-chip {
        cursor: pointer;
      }
      ha-state-icon {
        color: var(--color);
      }
      ha-state-icon.pulse {
        animation: 1s ease 0s infinite normal none running pulse;
      }
      ${uc.pulse}
    `}};oc([Kt({attribute:!1})],Tk.prototype,"hass",void 0),oc([ne()],Tk.prototype,"_config",void 0),Tk=oc([Bt(ug("alarm-control-panel"))],Tk),Vt(),Oe(),mg(),ic();var zk,Mk,Ik=class extends Nt{setConfig(){}static get styles(){return l`
      :host {
        flex-grow: 1;
      }
    `}};Ik=oc([Bt(ug("spacer"))],Ik),nv(),rv(),cv(),pv();var Pk,jk,Nk,Ok,Bk,Dk,Hk,Lk,Rk,Uk,Vk,Fk,Kk,Gk,qk,Yk,Wk,Xk,Zk,Jk,Qk,tC,eC,oC,nC,iC,aC,rC,sC,lC,cC,uC,dC,hC,pC,mC,fC,_C,gC,vC,yC,bC,wC,kC,CC,$C,EC,xC,AC,SC,TC,zC,MC,IC,PC,jC,NC,OC,BC,DC,HC,LC,RC,UC,VC,FC,KC,GC,qC,YC,WC,XC,ZC,JC,QC,t$,e$,o$,n$,i$,a$,r$,s$,l$,c$,u$,d$,h$,p$,m$,f$,_$=kt(()=>{z_(),Mk=`${zk=`${w_}-chips-card`}-editor`}),g$=kt(()=>{Vt(),Oe(),pi(),ec(),sk(),ic(),Pk=class extends Nt{constructor(...t){super(...t),this._guiModeAvailable=!0,this._guiMode=!0,this._translations=new Ds(this)}render(){const t=this._translations.localize;return J`
      <div class="header">
        <div class="back-title">
          <ha-icon-button
            .label=${this.hass.localize("ui.common.back")}
            @click=${this._goBack}
          >
            <ha-icon icon="mdi:arrow-left"></ha-icon>
          </ha-icon-button>
          <span slot="title"
            >${t("editor.chip.sub_element_editor.title")}</span
          >
        </div>
        <ha-button
          slot="secondaryAction"
          .disabled=${!this._guiModeAvailable}
          @click=${this._toggleMode}
          appearance="plain"
        >
          ${this.hass.localize(this._guiMode?"ui.panel.lovelace.editor.edit_card.show_code_editor":"ui.panel.lovelace.editor.edit_card.show_visual_editor")}
        </ha-button>
      </div>
      ${"chip"===this.config.type?J`
            <mushroom-chip-element-editor
              class="editor"
              .hass=${this.hass}
              .value=${this.config.elementConfig}
              @config-changed=${this._handleConfigChanged}
              @GUImode-changed=${this._handleGUIModeChanged}
            ></mushroom-chip-element-editor>
          `:""}
    `}_goBack(){ge(this,"go-back")}_toggleMode(){var t;null===(t=this._editorElement)||void 0===t||t.toggleMode()}_handleGUIModeChanged(t){t.stopPropagation(),this._guiMode=t.detail.guiMode,this._guiModeAvailable=t.detail.guiModeAvailable}_handleConfigChanged(t){this._guiModeAvailable=t.detail.guiModeAvailable}static get styles(){return l`
      .header {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .back-title {
        display: flex;
        align-items: center;
        font-size: 18px;
      }
      ha-icon {
        display: flex;
        align-items: center;
        justify-content: center;
      }
    `}},oc([Kt({attribute:!1})],Pk.prototype,"config",void 0),oc([ne()],Pk.prototype,"_guiModeAvailable",void 0),oc([ne()],Pk.prototype,"_guiMode",void 0),oc([le(".editor")],Pk.prototype,"_editorElement",void 0),Pk=oc([Bt("mushroom-sub-element-editor")],Pk)}),v$=kt(()=>{Lt(),Be(),jk={},Nk=ue(class extends de{constructor(){super(...arguments),this.ot=jk}render(t,e){return e()}update(t,[e,o]){if(Array.isArray(e)){if(Array.isArray(this.ot)&&this.ot.length===e.length&&e.every((t,e)=>t===this.ot[e]))return tt}else if(this.ot===e)return tt;return this.ot=Array.isArray(e)?Array.from(e):e,this.render(e,o)}})}),y$=kt(()=>{v$()}),b$=kt(()=>{Lt(),({I:Ok}=pt),Bk=()=>document.createComment(""),Dk={},Hk=(t,e=Dk)=>t._$AH=e}),w$=kt(()=>{Lt(),Be(),b$(),Lk=ue(class extends de{constructor(){super(...arguments),this.key=et}render(t,e){return this.key=t,e}update(t,[e,o]){return e!==this.key&&(Hk(t),this.key=e),o}})}),k$=kt(()=>{w$()}),C$=/* @__PURE__ */$t({AutoScroll:()=>mE,MultiDrag:()=>bE,OnSpill:()=>i$,Sortable:()=>rE,Swap:()=>yE,default:()=>rE});function $$(t,e){(null==e||e>t.length)&&(e=t.length);for(var o=0,n=Array(e);o<e;o++)n[o]=t[o];return n}function E$(t,e,o){return(e=function(t){var e=function(t,e){if("object"!=typeof t||!t)return t;var o=t[Symbol.toPrimitive];if(void 0!==o){var n=o.call(t,e||"default");if("object"!=typeof n)return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===e?String:Number)(t)}(t,"string");return"symbol"==typeof e?e:e+""}(e))in t?Object.defineProperty(t,e,{value:o,enumerable:!0,configurable:!0,writable:!0}):t[e]=o,t}function x$(){return x$=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var o=arguments[e];for(var n in o)({}).hasOwnProperty.call(o,n)&&(t[n]=o[n])}return t},x$.apply(null,arguments)}function A$(t,e){var o=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);e&&(n=n.filter(function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable})),o.push.apply(o,n)}return o}function S$(t){for(var e=1;e<arguments.length;e++){var o=null!=arguments[e]?arguments[e]:{};e%2?A$(Object(o),!0).forEach(function(e){E$(t,e,o[e])}):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(o)):A$(Object(o)).forEach(function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(o,e))})}return t}function T$(t){return function(t){if(Array.isArray(t))return $$(t)}(t)||function(t){if("undefined"!=typeof Symbol&&null!=t[Symbol.iterator]||null!=t["@@iterator"])return Array.from(t)}(t)||function(t,e){if(t){if("string"==typeof t)return $$(t,e);var o={}.toString.call(t).slice(8,-1);return"Object"===o&&t.constructor&&(o=t.constructor.name),"Map"===o||"Set"===o?Array.from(t):"Arguments"===o||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o)?$$(t,e):void 0}}(t)||function(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function z$(t){return z$="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},z$(t)}function M$(t){if("undefined"!=typeof window&&window.navigator)return!!/* @__PURE__ */navigator.userAgent.match(t)}function I$(t,e,o){t.addEventListener(e,o,!Rk&&qk)}function P$(t,e,o){t.removeEventListener(e,o,!Rk&&qk)}function j$(t,e){if(e){if(">"===e[0]&&(e=e.substring(1)),t)try{if(t.matches)return t.matches(e);if(t.msMatchesSelector)return t.msMatchesSelector(e);if(t.webkitMatchesSelector)return t.webkitMatchesSelector(e)}catch(G){return!1}return!1}}function N$(t){return t.host&&t!==document&&t.host.nodeType&&t.host!==t?t.host:t.parentNode}function O$(t,e,o,n){if(t){o=o||document;do{if(null!=e&&(">"===e[0]?t.parentNode===o&&j$(t,e):j$(t,e))||n&&t===o)return t;if(t===o)break}while(t=N$(t))}return null}function B$(t,e,o){t&&e&&(t.classList?t.classList[o?"add":"remove"](e):t.className=((" "+t.className+" ").replace(Yk," ").replace(" "+e+" "," ")+(o?" "+e:"")).replace(Yk," "))}function D$(t,e,o){var n=t&&t.style;if(n){if(void 0===o)return document.defaultView&&document.defaultView.getComputedStyle?o=document.defaultView.getComputedStyle(t,""):t.currentStyle&&(o=t.currentStyle),void 0===e?o:o[e];e in n||-1!==e.indexOf("webkit")||(e="-webkit-"+e),n[e]=o+("string"==typeof o?"":"px")}}function H$(t,e){var o="";if("string"==typeof t)o=t;else do{var n=D$(t,"transform");n&&"none"!==n&&(o=n+" "+o)}while(!e&&(t=t.parentNode));var i=window.DOMMatrix||window.WebKitCSSMatrix||window.CSSMatrix||window.MSCSSMatrix;return i&&new i(o)}function L$(t,e,o){if(t){var n=t.getElementsByTagName(e),i=0,a=n.length;if(o)for(;i<a;i++)o(n[i],i);return n}return[]}function R$(){var t=document.scrollingElement;return t||document.documentElement}function U$(t,e,o,n,i){if(t.getBoundingClientRect||t===window){var a,r,s,l,c,u,d;if(t!==window&&t.parentNode&&t!==R$()?(r=(a=t.getBoundingClientRect()).top,s=a.left,l=a.bottom,c=a.right,u=a.height,d=a.width):(r=0,s=0,l=window.innerHeight,c=window.innerWidth,u=window.innerHeight,d=window.innerWidth),(e||o)&&t!==window&&(i=i||t.parentNode,!Rk))do{if(i&&i.getBoundingClientRect&&("none"!==D$(i,"transform")||o&&"static"!==D$(i,"position"))){var h=i.getBoundingClientRect();r-=h.top+parseInt(D$(i,"border-top-width")),s-=h.left+parseInt(D$(i,"border-left-width")),l=r+a.height,c=s+a.width;break}}while(i=i.parentNode);if(n&&t!==window){var p=H$(i||t),m=p&&p.a,f=p&&p.d;p&&(l=(r/=f)+(u/=f),c=(s/=m)+(d/=m))}return{top:r,left:s,bottom:l,right:c,width:d,height:u}}}function V$(t,e,o){for(var n=Y$(t,!0),i=U$(t)[e];n;){var a=U$(n)[o];if(!("top"===o||"left"===o?i>=a:i<=a))return n;if(n===R$())break;n=Y$(n,!1)}return!1}function F$(t,e,o,n){for(var i=0,a=0,r=t.children;a<r.length;){if("none"!==r[a].style.display&&r[a]!==rE.ghost&&(n||r[a]!==rE.dragged)&&O$(r[a],o.draggable,t,!1)){if(i===e)return r[a];i++}a++}return null}function K$(t,e){for(var o=t.lastElementChild;o&&(o===rE.ghost||"none"===D$(o,"display")||e&&!j$(o,e));)o=o.previousElementSibling;return o||null}function G$(t,e){var o=0;if(!t||!t.parentNode)return-1;for(;t=t.previousElementSibling;)"TEMPLATE"===t.nodeName.toUpperCase()||t===rE.clone||e&&!j$(t,e)||o++;return o}function q$(t){var e=0,o=0,n=R$();if(t)do{var i=H$(t),a=i.a,r=i.d;e+=t.scrollLeft*a,o+=t.scrollTop*r}while(t!==n&&(t=t.parentNode));return[e,o]}function Y$(t,e){if(!t||!t.getBoundingClientRect)return R$();var o=t,n=!1;do{if(o.clientWidth<o.scrollWidth||o.clientHeight<o.scrollHeight){var i=D$(o);if(o.clientWidth<o.scrollWidth&&("auto"==i.overflowX||"scroll"==i.overflowX)||o.clientHeight<o.scrollHeight&&("auto"==i.overflowY||"scroll"==i.overflowY)){if(!o.getBoundingClientRect||o===document.body)return R$();if(n||e)return o;n=!0}}}while(o=o.parentNode);return R$()}function W$(t,e){if(t&&e)for(var o in e)e.hasOwnProperty(o)&&(t[o]=e[o]);return t}function X$(t,e){return Math.round(t.top)===Math.round(e.top)&&Math.round(t.left)===Math.round(e.left)&&Math.round(t.height)===Math.round(e.height)&&Math.round(t.width)===Math.round(e.width)}function Z$(t,e){return function(){if(!Wk){var o=arguments;1===o.length?t.call(this,o[0]):t.apply(this,o),Wk=setTimeout(function(){Wk=void 0},e)}}}function J$(t,e,o){t.scrollLeft+=e,t.scrollTop+=o}function Q$(t){var e=window.Polymer,o=window.jQuery||window.Zepto;return e&&e.dom?e.dom(t).cloneNode(!0):o?o(t).clone(!0)[0]:t.cloneNode(!0)}function tE(t,e){D$(t,"position","absolute"),D$(t,"top",e.top),D$(t,"left",e.left),D$(t,"width",e.width),D$(t,"height",e.height)}function eE(t){D$(t,"position",""),D$(t,"top",""),D$(t,"left",""),D$(t,"width",""),D$(t,"height","")}function oE(t,e,o){var n={};return Array.from(t.children).forEach(function(i){var a,r,s,l;if(O$(i,e.draggable,t,!1)&&!i.animated&&i!==o){var c=U$(i);n.left=Math.min(null!==(a=n.left)&&void 0!==a?a:1/0,c.left),n.top=Math.min(null!==(r=n.top)&&void 0!==r?r:1/0,c.top),n.right=Math.max(null!==(s=n.right)&&void 0!==s?s:-1/0,c.right),n.bottom=Math.max(null!==(l=n.bottom)&&void 0!==l?l:-1/0,c.bottom)}}),n.width=n.right-n.left,n.height=n.bottom-n.top,n.x=n.left,n.y=n.top,n}function nE(){var t,e=[];return{captureAnimationState:function(){e=[],this.options.animation&&[].slice.call(this.el.children).forEach(function(t){if("none"!==D$(t,"display")&&t!==rE.ghost){e.push({target:t,rect:U$(t)});var o=S$({},e[e.length-1].rect);if(t.thisAnimationDuration){var n=H$(t,!0);n&&(o.top-=n.f,o.left-=n.e)}t.fromRect=o}})},addAnimationState:function(t){e.push(t)},removeAnimationState:function(t){e.splice(function(t,e){for(var o in t)if(t.hasOwnProperty(o))for(var n in e)if(e.hasOwnProperty(n)&&e[n]===t[o][n])return Number(o);return-1}(e,{target:t}),1)},animateAll:function(o){var n=this;if(!this.options.animation)return clearTimeout(t),void("function"==typeof o&&o());var i=!1,a=0;e.forEach(function(t){var e=0,o=t.target,r=o.fromRect,s=U$(o),l=o.prevFromRect,c=o.prevToRect,u=t.rect,d=H$(o,!0);d&&(s.top-=d.f,s.left-=d.e),o.toRect=s,o.thisAnimationDuration&&X$(l,s)&&!X$(r,s)&&(u.top-s.top)/(u.left-s.left)===(r.top-s.top)/(r.left-s.left)&&(e=function(t,e,o,n){return Math.sqrt(Math.pow(e.top-t.top,2)+Math.pow(e.left-t.left,2))/Math.sqrt(Math.pow(e.top-o.top,2)+Math.pow(e.left-o.left,2))*n.animation}(u,l,c,n.options)),X$(s,r)||(o.prevFromRect=r,o.prevToRect=s,e||(e=n.options.animation),n.animate(o,u,s,e)),e&&(i=!0,a=Math.max(a,e),clearTimeout(o.animationResetTimer),o.animationResetTimer=setTimeout(function(){o.animationTime=0,o.prevFromRect=null,o.fromRect=null,o.prevToRect=null,o.thisAnimationDuration=null},e),o.thisAnimationDuration=e)}),clearTimeout(t),i?t=setTimeout(function(){"function"==typeof o&&o()},a):"function"==typeof o&&o(),e=[]},animate:function(t,e,o,n){if(n){D$(t,"transition",""),D$(t,"transform","");var i=H$(this.el),a=i&&i.a,r=i&&i.d,s=(e.left-o.left)/(a||1),l=(e.top-o.top)/(r||1);t.animatingX=!!s,t.animatingY=!!l,D$(t,"transform","translate3d("+s+"px,"+l+"px,0)"),this.forRepaintDummy=function(t){return t.offsetWidth}(t),D$(t,"transition","transform "+n+"ms"+(this.options.easing?" "+this.options.easing:"")),D$(t,"transform","translate3d(0,0,0)"),"number"==typeof t.animated&&clearTimeout(t.animated),t.animated=setTimeout(function(){D$(t,"transition",""),D$(t,"transform",""),t.animated=!1,t.animatingX=!1,t.animatingY=!1},n)}}}}function iE(t){var e=t.sortable,o=t.rootEl,n=t.name,i=t.targetEl,a=t.cloneEl,r=t.toEl,s=t.fromEl,l=t.oldIndex,c=t.newIndex,u=t.oldDraggableIndex,d=t.newDraggableIndex,h=t.originalEvent,p=t.putSortable,m=t.extraEventProperties;if(e=e||o&&o[Xk]){var f,_=e.options,g="on"+n.charAt(0).toUpperCase()+n.substr(1);!window.CustomEvent||Rk||Uk?(f=document.createEvent("Event")).initEvent(n,!0,!0):f=new CustomEvent(n,{bubbles:!0,cancelable:!0}),f.to=r||o,f.from=s||o,f.item=i||o,f.clone=a,f.oldIndex=l,f.newIndex=c,f.oldDraggableIndex=u,f.newDraggableIndex=d,f.originalEvent=h,f.pullMode=p?p.lastPutMode:void 0;var v=S$(S$({},m),Qk.getEventProperties(n,e));for(var y in v)f[y]=v[y];o&&o.dispatchEvent(f),_[g]&&_[g].call(e,f)}}function aE(t){iE(S$({putSortable:fC,cloneEl:lC,targetEl:oC,rootEl:aC,oldIndex:uC,oldDraggableIndex:hC,newIndex:dC,newDraggableIndex:pC},t))}function rE(t,e){if(!t||!t.nodeType||1!==t.nodeType)throw"Sortable: `el` must be an HTMLElement, not ".concat({}.toString.call(t));this.el=t,this.options=e=x$({},e),t[Xk]=this;var o={group:null,sort:!0,disabled:!1,store:null,handle:null,draggable:/^[uo]l$/i.test(t.nodeName)?">li":">*",swapThreshold:1,invertSwap:!1,invertedSwapThreshold:null,removeCloneOnHide:!0,direction:function(){return LC(t,this.options)},ghostClass:"sortable-ghost",chosenClass:"sortable-chosen",dragClass:"sortable-drag",ignore:"a, img",filter:null,preventOnFilter:!0,animation:0,easing:null,setData:function(t,e){t.setData("Text",e.textContent)},dropBubble:!1,dragoverBubble:!1,dataIdAttr:"data-id",delay:0,delayOnTouchOnly:!1,touchStartThreshold:(Number.parseInt?Number:window).parseInt(window.devicePixelRatio,10)||1,forceFallback:!1,fallbackClass:"sortable-fallback",fallbackOnBody:!1,fallbackTolerance:0,fallbackOffset:{x:0,y:0},supportPointer:!1!==rE.supportPointer&&"PointerEvent"in window&&(!Fk||Kk),emptyInsertThreshold:5};for(var n in Qk.initializePlugins(this,t,o),o)!(n in e)&&(e[n]=o[n]);for(var i in VC(e),this)"_"===i.charAt(0)&&"function"==typeof this[i]&&(this[i]=this[i].bind(this));this.nativeDraggable=!e.forceFallback&&DC,this.nativeDraggable&&(this.options.touchStartThreshold=1),e.supportPointer?I$(t,"pointerdown",this._onTapStart):(I$(t,"mousedown",this._onTapStart),I$(t,"touchstart",this._onTapStart)),this.nativeDraggable&&(I$(t,"dragover",this),I$(t,"dragenter",this)),vC.push(this.el),e.store&&e.store.get&&this.sort(e.store.get(this)||[]),x$(this,nE())}function sE(t,e,o,n,i,a,r,s){var l,c,u=t[Xk],d=u.options.onMove;return!window.CustomEvent||Rk||Uk?(l=document.createEvent("Event")).initEvent("move",!0,!0):l=new CustomEvent("move",{bubbles:!0,cancelable:!0}),l.to=e,l.from=t,l.dragged=o,l.draggedRect=n,l.related=i||e,l.relatedRect=a||U$(e),l.willInsertAfter=s,l.originalEvent=r,t.dispatchEvent(l),d&&(c=d.call(u,l,r)),c}function lE(t){t.draggable=!1}function cE(){PC=!1}function uE(t,e,o,n,i,a,r,s){var l=n?t.clientY:t.clientX,c=n?o.height:o.width,u=n?o.top:o.left,d=n?o.bottom:o.right,h=!1;if(!r)if(s&&zC<c*i){if(!SC&&(1===AC?l>u+c*a/2:l<d-c*a/2)&&(SC=!0),SC)h=!0;else if(1===AC?l<u+zC:l>d-zC)return-AC}else if(l>u+c*(1-i)/2&&l<d-c*(1-i)/2)return function(t){return G$(oC)<G$(t)?1:-1}(e);return(h=h||r)&&(l<u+c*a/2||l>d-c*a/2)?l>u+c/2?1:-1:0}function dE(t){for(var e=t.tagName+t.className+t.src+t.href+t.textContent,o=e.length,n=0;o--;)n+=e.charCodeAt(o);return n.toString(36)}function hE(t){return setTimeout(t,0)}function pE(t){return clearTimeout(t)}function mE(){function t(){for(var t in this.defaults={scroll:!0,forceAutoScrollFallback:!1,scrollSensitivity:30,scrollSpeed:10,bubbleScroll:!0},this)"_"===t.charAt(0)&&"function"==typeof this[t]&&(this[t]=this[t].bind(this))}return t.prototype={dragStarted:function(t){var e=t.originalEvent;this.sortable.nativeDraggable?I$(document,"dragover",this._handleAutoScroll):this.options.supportPointer?I$(document,"pointermove",this._handleFallbackAutoScroll):e.touches?I$(document,"touchmove",this._handleFallbackAutoScroll):I$(document,"mousemove",this._handleFallbackAutoScroll)},dragOverCompleted:function(t){var e=t.originalEvent;this.options.dragOverBubble||e.rootEl||this._handleAutoScroll(e)},drop:function(){this.sortable.nativeDraggable?P$(document,"dragover",this._handleAutoScroll):(P$(document,"pointermove",this._handleFallbackAutoScroll),P$(document,"touchmove",this._handleFallbackAutoScroll),P$(document,"mousemove",this._handleFallbackAutoScroll)),_E(),fE(),clearTimeout(Wk),Wk=void 0},nulling:function(){t$=XC=WC=ZC=e$=JC=QC=null,YC.length=0},_handleFallbackAutoScroll:function(t){this._handleAutoScroll(t,!0)},_handleAutoScroll:function(t,e){var o=this,n=(t.touches?t.touches[0]:t).clientX,i=(t.touches?t.touches[0]:t).clientY,a=document.elementFromPoint(n,i);if(t$=t,e||this.options.forceAutoScrollFallback||Uk||Rk||Fk){o$(t,this.options,a,e);var r=Y$(a,!0);!ZC||e$&&n===JC&&i===QC||(e$&&_E(),e$=setInterval(function(){var a=Y$(document.elementFromPoint(n,i),!0);a!==r&&(r=a,fE()),o$(t,o.options,a,e)},10),JC=n,QC=i)}else{if(!this.options.bubbleScroll||Y$(a,!0)===R$())return void fE();o$(t,this.options,Y$(a,!1),!1)}}},x$(t,{pluginName:"scroll",initializeByDefault:!0})}function fE(){YC.forEach(function(t){clearInterval(t.pid)}),YC=[]}function _E(){clearInterval(e$)}function gE(){}function vE(){}function yE(){function t(){this.defaults={swapClass:"sortable-swap-highlight"}}return t.prototype={dragStart:function(t){a$=t.dragEl},dragOverValid:function(t){var e=t.completed,o=t.target,n=t.onMove,i=t.activeSortable,a=t.changed,r=t.cancel;if(i.options.swap){var s=this.sortable.el,l=this.options;if(o&&o!==s){var c=a$;!1!==n(o)?(B$(o,l.swapClass,!0),a$=o):a$=null,c&&c!==a$&&B$(c,l.swapClass,!1)}a(),e(!0),r()}},drop:function(t){var e=t.activeSortable,o=t.putSortable,n=t.dragEl,i=o||this.sortable,a=this.options;a$&&B$(a$,a.swapClass,!1),a$&&(a.swap||o&&o.options.swap)&&n!==a$&&(i.captureAnimationState(),i!==e&&e.captureAnimationState(),function(t,e){var o,n,i=t.parentNode,a=e.parentNode;if(!i||!a||i.isEqualNode(e)||a.isEqualNode(t))return;o=G$(t),n=G$(e),i.isEqualNode(a)&&o<n&&n++;i.insertBefore(e,i.children[o]),a.insertBefore(t,a.children[n])}(n,a$),i.animateAll(),i!==e&&e.animateAll())},nulling:function(){a$=null}},x$(t,{pluginName:"swap",eventProperties:function(){return{swapItem:a$}}})}function bE(){function t(t){for(var e in this)"_"===e.charAt(0)&&"function"==typeof this[e]&&(this[e]=this[e].bind(this));t.options.avoidImplicitDeselect||(t.options.supportPointer?I$(document,"pointerup",this._deselectMultiDrag):(I$(document,"mouseup",this._deselectMultiDrag),I$(document,"touchend",this._deselectMultiDrag))),I$(document,"keydown",this._checkKeyDown),I$(document,"keyup",this._checkKeyUp),this.defaults={selectedClass:"sortable-selected",multiDragKey:null,avoidImplicitDeselect:!1,setData:function(e,o){var n="";r$.length&&c$===t?r$.forEach(function(t,e){n+=(e?", ":"")+t.textContent}):n=o.textContent,e.setData("Text",n)}}}return t.prototype={multiDragKeyDown:!1,isMultiDrag:!1,delayStartGlobal:function(t){p$=t.dragEl},delayEnded:function(){this.isMultiDrag=~r$.indexOf(p$)},setupClone:function(t){var e=t.sortable,o=t.cancel;if(this.isMultiDrag){for(var n=0;n<r$.length;n++)s$.push(Q$(r$[n])),s$[n].sortableIndex=r$[n].sortableIndex,s$[n].draggable=!1,s$[n].style["will-change"]="",B$(s$[n],this.options.selectedClass,!1),r$[n]===p$&&B$(s$[n],this.options.chosenClass,!1);e._hideClone(),o()}},clone:function(t){var e=t.sortable,o=t.rootEl,n=t.dispatchSortableEvent,i=t.cancel;this.isMultiDrag&&(this.options.removeCloneOnHide||r$.length&&c$===e&&(wE(!0,o),n("clone"),i()))},showClone:function(t){var e=t.cloneNowShown,o=t.rootEl,n=t.cancel;this.isMultiDrag&&(wE(!1,o),s$.forEach(function(t){D$(t,"display","")}),e(),f$=!1,n())},hideClone:function(t){var e=this;t.sortable;var o=t.cloneNowHidden,n=t.cancel;this.isMultiDrag&&(s$.forEach(function(t){D$(t,"display","none"),e.options.removeCloneOnHide&&t.parentNode&&t.parentNode.removeChild(t)}),o(),f$=!0,n())},dragStartGlobal:function(t){t.sortable,!this.isMultiDrag&&c$&&c$.multiDrag._deselectMultiDrag(),r$.forEach(function(t){t.sortableIndex=G$(t)}),r$=r$.sort(function(t,e){return t.sortableIndex-e.sortableIndex}),h$=!0},dragStarted:function(t){var e=this,o=t.sortable;if(this.isMultiDrag){if(this.options.sort&&(o.captureAnimationState(),this.options.animation)){r$.forEach(function(t){t!==p$&&D$(t,"position","absolute")});var n=U$(p$,!1,!0,!0);r$.forEach(function(t){t!==p$&&tE(t,n)}),d$=!0,u$=!0}o.animateAll(function(){d$=!1,u$=!1,e.options.animation&&r$.forEach(function(t){eE(t)}),e.options.sort&&kE()})}},dragOver:function(t){var e=t.target,o=t.completed,n=t.cancel;d$&&~r$.indexOf(e)&&(o(!1),n())},revert:function(t){var e=t.fromSortable,o=t.rootEl,n=t.sortable,i=t.dragRect;r$.length>1&&(r$.forEach(function(t){n.addAnimationState({target:t,rect:d$?U$(t):i}),eE(t),t.fromRect=i,e.removeAnimationState(t)}),d$=!1,function(t,e){r$.forEach(function(o,n){var i=e.children[o.sortableIndex+(t?Number(n):0)];i?e.insertBefore(o,i):e.appendChild(o)})}(!this.options.removeCloneOnHide,o))},dragOverCompleted:function(t){var e=t.sortable,o=t.isOwner,n=t.insertion,i=t.activeSortable,a=t.parentEl,r=t.putSortable,s=this.options;if(n){if(o&&i._hideClone(),u$=!1,s.animation&&r$.length>1&&(d$||!o&&!i.options.sort&&!r)){var l=U$(p$,!1,!0,!0);r$.forEach(function(t){t!==p$&&(tE(t,l),a.appendChild(t))}),d$=!0}if(!o)if(d$||kE(),r$.length>1){var c=f$;i._showClone(e),i.options.animation&&!f$&&c&&s$.forEach(function(t){i.addAnimationState({target:t,rect:m$}),t.fromRect=m$,t.thisAnimationDuration=null})}else i._showClone(e)}},dragOverAnimationCapture:function(t){var e=t.dragRect,o=t.isOwner,n=t.activeSortable;if(r$.forEach(function(t){t.thisAnimationDuration=null}),n.options.animation&&!o&&n.multiDrag.isMultiDrag){m$=x$({},e);var i=H$(p$,!0);m$.top-=i.f,m$.left-=i.e}},dragOverAnimationComplete:function(){d$&&(d$=!1,kE())},drop:function(t){var e=t.originalEvent,o=t.rootEl,n=t.parentEl,i=t.sortable,a=t.dispatchSortableEvent,r=t.oldIndex,s=t.putSortable,l=s||this.sortable;if(e){var c=this.options,u=n.children;if(!h$)if(c.multiDragKey&&!this.multiDragKeyDown&&this._deselectMultiDrag(),B$(p$,c.selectedClass,!~r$.indexOf(p$)),~r$.indexOf(p$))r$.splice(r$.indexOf(p$),1),l$=null,iE({sortable:i,rootEl:o,name:"deselect",targetEl:p$,originalEvent:e});else{if(r$.push(p$),iE({sortable:i,rootEl:o,name:"select",targetEl:p$,originalEvent:e}),e.shiftKey&&l$&&i.el.contains(l$)){var d=G$(l$),h=G$(p$);~d&&~h&&d!==h&&function(){var t,a;h>d?(a=d,t=h):(a=h,t=d+1);for(var r=c.filter;a<t;a++)~r$.indexOf(u[a])||O$(u[a],c.draggable,n,!1)&&(r&&("function"==typeof r?r.call(i,e,u[a],i):r.split(",").some(function(t){return O$(u[a],t.trim(),n,!1)}))||(B$(u[a],c.selectedClass,!0),r$.push(u[a]),iE({sortable:i,rootEl:o,name:"select",targetEl:u[a],originalEvent:e})))}()}else l$=p$;c$=l}if(h$&&this.isMultiDrag){if(d$=!1,(n[Xk].options.sort||n!==o)&&r$.length>1){var p=U$(p$),m=G$(p$,":not(."+this.options.selectedClass+")");if(!u$&&c.animation&&(p$.thisAnimationDuration=null),l.captureAnimationState(),!u$&&(c.animation&&(p$.fromRect=p,r$.forEach(function(t){if(t.thisAnimationDuration=null,t!==p$){var e=d$?U$(t):p;t.fromRect=e,l.addAnimationState({target:t,rect:e})}})),kE(),r$.forEach(function(t){u[m]?n.insertBefore(t,u[m]):n.appendChild(t),m++}),r===G$(p$))){var f=!1;r$.forEach(function(t){t.sortableIndex===G$(t)||(f=!0)}),f&&(a("update"),a("sort"))}r$.forEach(function(t){eE(t)}),l.animateAll()}c$=l}(o===n||s&&"clone"!==s.lastPutMode)&&s$.forEach(function(t){t.parentNode&&t.parentNode.removeChild(t)})}},nullingGlobal:function(){this.isMultiDrag=h$=!1,s$.length=0},destroyGlobal:function(){this._deselectMultiDrag(),P$(document,"pointerup",this._deselectMultiDrag),P$(document,"mouseup",this._deselectMultiDrag),P$(document,"touchend",this._deselectMultiDrag),P$(document,"keydown",this._checkKeyDown),P$(document,"keyup",this._checkKeyUp)},_deselectMultiDrag:function(t){if(!(void 0!==h$&&h$||c$!==this.sortable||t&&O$(t.target,this.options.draggable,this.sortable.el,!1)||t&&0!==t.button))for(;r$.length;){var e=r$[0];B$(e,this.options.selectedClass,!1),r$.shift(),iE({sortable:this.sortable,rootEl:this.sortable.el,name:"deselect",targetEl:e,originalEvent:t})}},_checkKeyDown:function(t){t.key===this.options.multiDragKey&&(this.multiDragKeyDown=!0)},_checkKeyUp:function(t){t.key===this.options.multiDragKey&&(this.multiDragKeyDown=!1)}},x$(t,{pluginName:"multiDrag",utils:{select:function(t){var e=t.parentNode[Xk];e&&e.options.multiDrag&&!~r$.indexOf(t)&&(c$&&c$!==e&&(c$.multiDrag._deselectMultiDrag(),c$=e),B$(t,e.options.selectedClass,!0),r$.push(t))},deselect:function(t){var e=t.parentNode[Xk],o=r$.indexOf(t);e&&e.options.multiDrag&&~o&&(B$(t,e.options.selectedClass,!1),r$.splice(o,1))}},eventProperties:function(){var t=this,e=[],o=[];return r$.forEach(function(n){var i;e.push({multiDragElement:n,index:n.sortableIndex}),i=d$&&n!==p$?-1:d$?G$(n,":not(."+t.options.selectedClass+")"):G$(n),o.push({multiDragElement:n,index:i})}),{items:T$(r$),clones:[].concat(s$),oldIndicies:e,newIndicies:o}},optionListeners:{multiDragKey:function(t){return"ctrl"===(t=t.toLowerCase())?t="Control":t.length>1&&(t=t.charAt(0).toUpperCase()+t.substr(1)),t}}})}function wE(t,e){s$.forEach(function(o,n){var i=e.children[o.sortableIndex+(t?Number(n):0)];i?e.insertBefore(o,i):e.appendChild(o)})}function kE(){r$.forEach(function(t){t!==p$&&t.parentNode&&t.parentNode.removeChild(t)})}var CE,$E,EE,xE,AE,SE,TE,zE,ME,IE,PE,jE,NE,OE,BE,DE=kt(()=>{Rk=M$(/(?:Trident.*rv[ :]?11\.|msie|iemobile|Windows Phone)/i),Uk=M$(/Edge/i),Vk=M$(/firefox/i),Fk=M$(/safari/i)&&!M$(/chrome/i)&&!M$(/android/i),Kk=M$(/iP(ad|od|hone)/i),Gk=M$(/chrome/i)&&M$(/android/i),qk={capture:!1,passive:!1},Yk=/\s+/g,Xk="Sortable"+/* @__PURE__ */(new Date).getTime(),Zk=[],Jk={initializeByDefault:!0},Qk={mount:function(t){for(var e in Jk)Jk.hasOwnProperty(e)&&!(e in t)&&(t[e]=Jk[e]);Zk.forEach(function(e){if(e.pluginName===t.pluginName)throw"Sortable: Cannot mount plugin ".concat(t.pluginName," more than once")}),Zk.push(t)},pluginEvent:function(t,e,o){var n=this;this.eventCanceled=!1,o.cancel=function(){n.eventCanceled=!0};var i=t+"Global";Zk.forEach(function(n){e[n.pluginName]&&(e[n.pluginName][i]&&e[n.pluginName][i](S$({sortable:e},o)),e.options[n.pluginName]&&e[n.pluginName][t]&&e[n.pluginName][t](S$({sortable:e},o)))})},initializePlugins:function(t,e,o,n){for(var i in Zk.forEach(function(n){var i=n.pluginName;if(t.options[i]||n.initializeByDefault){var a=new n(t,e,t.options);a.sortable=t,a.options=t.options,t[i]=a,x$(o,a.defaults)}}),t.options)if(t.options.hasOwnProperty(i)){var a=this.modifyOption(t,i,t.options[i]);void 0!==a&&(t.options[i]=a)}},getEventProperties:function(t,e){var o={};return Zk.forEach(function(n){"function"==typeof n.eventProperties&&x$(o,n.eventProperties.call(e[n.pluginName],t))}),o},modifyOption:function(t,e,o){var n;return Zk.forEach(function(i){t[i.pluginName]&&i.optionListeners&&"function"==typeof i.optionListeners[e]&&(n=i.optionListeners[e].call(t[i.pluginName],o))}),n}},tC=["evt"],eC=function(t,e){var o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},n=o.evt,i=function(t,e){if(null==t)return{};var o,n,i=function(t,e){if(null==t)return{};var o={};for(var n in t)if({}.hasOwnProperty.call(t,n)){if(-1!==e.indexOf(n))continue;o[n]=t[n]}return o}(t,e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(t);for(n=0;n<a.length;n++)o=a[n],-1===e.indexOf(o)&&{}.propertyIsEnumerable.call(t,o)&&(i[o]=t[o])}return i}(o,tC);Qk.pluginEvent.bind(rE)(t,e,S$({dragEl:oC,parentEl:nC,ghostEl:iC,rootEl:aC,nextEl:rC,lastDownEl:sC,cloneEl:lC,cloneHidden:cC,dragStarted:EC,putSortable:fC,activeSortable:rE.active,originalEvent:n,oldIndex:uC,oldDraggableIndex:hC,newIndex:dC,newDraggableIndex:pC,hideGhostForTarget:FC,unhideGhostForTarget:KC,cloneNowHidden:function(){cC=!0},cloneNowShown:function(){cC=!1},dispatchSortableEvent:function(t){aE({sortable:e,name:t,originalEvent:n})}},i))},_C=!1,gC=!1,vC=[],SC=!1,TC=!1,IC=[],PC=!1,jC=[],NC="undefined"!=typeof document,OC=Kk,BC=Uk||Rk?"cssFloat":"float",DC=NC&&!Gk&&!Kk&&"draggable"in document.createElement("div"),HC=function(){if(NC){if(Rk)return!1;var t=document.createElement("x");return t.style.cssText="pointer-events:auto","auto"===t.style.pointerEvents}}(),LC=function(t,e){var o=D$(t),n=parseInt(o.width)-parseInt(o.paddingLeft)-parseInt(o.paddingRight)-parseInt(o.borderLeftWidth)-parseInt(o.borderRightWidth),i=F$(t,0,e),a=F$(t,1,e),r=i&&D$(i),s=a&&D$(a),l=r&&parseInt(r.marginLeft)+parseInt(r.marginRight)+U$(i).width,c=s&&parseInt(s.marginLeft)+parseInt(s.marginRight)+U$(a).width;if("flex"===o.display)return"column"===o.flexDirection||"column-reverse"===o.flexDirection?"vertical":"horizontal";if("grid"===o.display)return o.gridTemplateColumns.split(" ").length<=1?"vertical":"horizontal";if(i&&r.float&&"none"!==r.float){var u="left"===r.float?"left":"right";return!a||"both"!==s.clear&&s.clear!==u?"horizontal":"vertical"}return i&&("block"===r.display||"flex"===r.display||"table"===r.display||"grid"===r.display||l>=n&&"none"===o[BC]||a&&"none"===o[BC]&&l+c>n)?"vertical":"horizontal"},RC=function(t,e,o){var n=o?t.left:t.top,i=o?t.right:t.bottom,a=o?t.width:t.height,r=o?e.left:e.top,s=o?e.right:e.bottom,l=o?e.width:e.height;return n===r||i===s||n+a/2===r+l/2},UC=function(t,e){var o;return vC.some(function(n){var i=n[Xk].options.emptyInsertThreshold;if(i&&!K$(n)){var a=U$(n),r=t>=a.left-i&&t<=a.right+i,s=e>=a.top-i&&e<=a.bottom+i;return r&&s?o=n:void 0}}),o},VC=function(t){function e(t,o){return function(n,i,a,r){var s=n.options.group.name&&i.options.group.name&&n.options.group.name===i.options.group.name;if(null==t&&(o||s))return!0;if(null==t||!1===t)return!1;if(o&&"clone"===t)return t;if("function"==typeof t)return e(t(n,i,a,r),o)(n,i,a,r);var l=(o?n:i).options.group.name;return!0===t||"string"==typeof t&&t===l||t.join&&t.indexOf(l)>-1}}var o={},n=t.group;n&&"object"==z$(n)||(n={name:n}),o.name=n.name,o.checkPull=e(n.pull,!0),o.checkPut=e(n.put),o.revertClone=n.revertClone,t.group=o},FC=function(){!HC&&iC&&D$(iC,"display","none")},KC=function(){!HC&&iC&&D$(iC,"display","")},NC&&!Gk&&document.addEventListener("click",function(t){if(gC)return t.preventDefault(),t.stopPropagation&&t.stopPropagation(),t.stopImmediatePropagation&&t.stopImmediatePropagation(),gC=!1,!1},!0),GC=function(t){if(oC){t=t.touches?t.touches[0]:t;var e=UC(t.clientX,t.clientY);if(e){var o={};for(var n in t)t.hasOwnProperty(n)&&(o[n]=t[n]);o.target=o.rootEl=e,o.preventDefault=void 0,o.stopPropagation=void 0,e[Xk]._onDragOver(o)}}},qC=function(t){oC&&oC.parentNode[Xk]._isOutsideThisEl(t.target)},rE.prototype={constructor:rE,_isOutsideThisEl:function(t){this.el.contains(t)||t===this.el||(xC=null)},_getDirection:function(t,e){return"function"==typeof this.options.direction?this.options.direction.call(this,t,e,oC):this.options.direction},_onTapStart:function(t){if(t.cancelable){var e=this,o=this.el,n=this.options,i=n.preventOnFilter,a=t.type,r=t.touches&&t.touches[0]||t.pointerType&&"touch"===t.pointerType&&t,s=(r||t).target,l=t.target.shadowRoot&&(t.path&&t.path[0]||t.composedPath&&t.composedPath()[0])||s,c=n.filter;if(function(t){jC.length=0;for(var e=t.getElementsByTagName("input"),o=e.length;o--;){var n=e[o];n.checked&&jC.push(n)}}(o),!oC&&!(/mousedown|pointerdown/.test(a)&&0!==t.button||n.disabled)&&!l.isContentEditable&&(this.nativeDraggable||!Fk||!s||"SELECT"!==s.tagName.toUpperCase())&&!((s=O$(s,n.draggable,o,!1))&&s.animated||sC===s)){if(uC=G$(s),hC=G$(s,n.draggable),"function"==typeof c){if(c.call(this,t,s,this))return aE({sortable:e,rootEl:l,name:"filter",targetEl:s,toEl:o,fromEl:o}),eC("filter",e,{evt:t}),void(i&&t.preventDefault())}else if(c&&(c=c.split(",").some(function(n){if(n=O$(l,n.trim(),o,!1))return aE({sortable:e,rootEl:n,name:"filter",targetEl:s,fromEl:o,toEl:o}),eC("filter",e,{evt:t}),!0})))return void(i&&t.preventDefault());n.handle&&!O$(l,n.handle,o,!1)||this._prepareDragStart(t,r,s)}}},_prepareDragStart:function(t,e,o){var n,i=this,a=i.el,r=i.options,s=a.ownerDocument;if(o&&!oC&&o.parentNode===a){var l=U$(o);if(aC=a,nC=(oC=o).parentNode,rC=oC.nextSibling,sC=o,mC=r.group,rE.dragged=oC,yC={target:oC,clientX:(e||t).clientX,clientY:(e||t).clientY},CC=yC.clientX-l.left,$C=yC.clientY-l.top,this._lastX=(e||t).clientX,this._lastY=(e||t).clientY,oC.style["will-change"]="all",n=function(){eC("delayEnded",i,{evt:t}),rE.eventCanceled?i._onDrop():(i._disableDelayedDragEvents(),!Vk&&i.nativeDraggable&&(oC.draggable=!0),i._triggerDragStart(t,e),aE({sortable:i,name:"choose",originalEvent:t}),B$(oC,r.chosenClass,!0))},r.ignore.split(",").forEach(function(t){L$(oC,t.trim(),lE)}),I$(s,"dragover",GC),I$(s,"mousemove",GC),I$(s,"touchmove",GC),r.supportPointer?(I$(s,"pointerup",i._onDrop),!this.nativeDraggable&&I$(s,"pointercancel",i._onDrop)):(I$(s,"mouseup",i._onDrop),I$(s,"touchend",i._onDrop),I$(s,"touchcancel",i._onDrop)),Vk&&this.nativeDraggable&&(this.options.touchStartThreshold=4,oC.draggable=!0),eC("delayStart",this,{evt:t}),!r.delay||r.delayOnTouchOnly&&!e||this.nativeDraggable&&(Uk||Rk))n();else{if(rE.eventCanceled)return void this._onDrop();r.supportPointer?(I$(s,"pointerup",i._disableDelayedDrag),I$(s,"pointercancel",i._disableDelayedDrag)):(I$(s,"mouseup",i._disableDelayedDrag),I$(s,"touchend",i._disableDelayedDrag),I$(s,"touchcancel",i._disableDelayedDrag)),I$(s,"mousemove",i._delayedDragTouchMoveHandler),I$(s,"touchmove",i._delayedDragTouchMoveHandler),r.supportPointer&&I$(s,"pointermove",i._delayedDragTouchMoveHandler),i._dragStartTimer=setTimeout(n,r.delay)}}},_delayedDragTouchMoveHandler:function(t){var e=t.touches?t.touches[0]:t;Math.max(Math.abs(e.clientX-this._lastX),Math.abs(e.clientY-this._lastY))>=Math.floor(this.options.touchStartThreshold/(this.nativeDraggable&&window.devicePixelRatio||1))&&this._disableDelayedDrag()},_disableDelayedDrag:function(){oC&&lE(oC),clearTimeout(this._dragStartTimer),this._disableDelayedDragEvents()},_disableDelayedDragEvents:function(){var t=this.el.ownerDocument;P$(t,"mouseup",this._disableDelayedDrag),P$(t,"touchend",this._disableDelayedDrag),P$(t,"touchcancel",this._disableDelayedDrag),P$(t,"pointerup",this._disableDelayedDrag),P$(t,"pointercancel",this._disableDelayedDrag),P$(t,"mousemove",this._delayedDragTouchMoveHandler),P$(t,"touchmove",this._delayedDragTouchMoveHandler),P$(t,"pointermove",this._delayedDragTouchMoveHandler)},_triggerDragStart:function(t,e){e=e||"touch"==t.pointerType&&t,!this.nativeDraggable||e?this.options.supportPointer?I$(document,"pointermove",this._onTouchMove):I$(document,e?"touchmove":"mousemove",this._onTouchMove):(I$(oC,"dragend",this),I$(aC,"dragstart",this._onDragStart));try{document.selection?hE(function(){document.selection.empty()}):window.getSelection().removeAllRanges()}catch(o){}},_dragStarted:function(t,e){if(_C=!1,aC&&oC){eC("dragStarted",this,{evt:e}),this.nativeDraggable&&I$(document,"dragover",qC);var o=this.options;!t&&B$(oC,o.dragClass,!1),B$(oC,o.ghostClass,!0),rE.active=this,t&&this._appendGhost(),aE({sortable:this,name:"start",originalEvent:e})}else this._nulling()},_emulateDragOver:function(){if(bC){this._lastX=bC.clientX,this._lastY=bC.clientY,FC();for(var t=document.elementFromPoint(bC.clientX,bC.clientY),e=t;t&&t.shadowRoot&&(t=t.shadowRoot.elementFromPoint(bC.clientX,bC.clientY))!==e;)e=t;if(oC.parentNode[Xk]._isOutsideThisEl(t),e)do{if(e[Xk]){if(e[Xk]._onDragOver({clientX:bC.clientX,clientY:bC.clientY,target:t,rootEl:e})&&!this.options.dragoverBubble)break}t=e}while(e=N$(e));KC()}},_onTouchMove:function(t){if(yC){var e=this.options,o=e.fallbackTolerance,n=e.fallbackOffset,i=t.touches?t.touches[0]:t,a=iC&&H$(iC,!0),r=iC&&a&&a.a,s=iC&&a&&a.d,l=OC&&MC&&q$(MC),c=(i.clientX-yC.clientX+n.x)/(r||1)+(l?l[0]-IC[0]:0)/(r||1),u=(i.clientY-yC.clientY+n.y)/(s||1)+(l?l[1]-IC[1]:0)/(s||1);if(!rE.active&&!_C){if(o&&Math.max(Math.abs(i.clientX-this._lastX),Math.abs(i.clientY-this._lastY))<o)return;this._onDragStart(t,!0)}if(iC){a?(a.e+=c-(wC||0),a.f+=u-(kC||0)):a={a:1,b:0,c:0,d:1,e:c,f:u};var d="matrix(".concat(a.a,",").concat(a.b,",").concat(a.c,",").concat(a.d,",").concat(a.e,",").concat(a.f,")");D$(iC,"webkitTransform",d),D$(iC,"mozTransform",d),D$(iC,"msTransform",d),D$(iC,"transform",d),wC=c,kC=u,bC=i}t.cancelable&&t.preventDefault()}},_appendGhost:function(){if(!iC){var t=this.options.fallbackOnBody?document.body:aC,e=U$(oC,!0,OC,!0,t),o=this.options;if(OC){for(MC=t;"static"===D$(MC,"position")&&"none"===D$(MC,"transform")&&MC!==document;)MC=MC.parentNode;MC!==document.body&&MC!==document.documentElement?(MC===document&&(MC=R$()),e.top+=MC.scrollTop,e.left+=MC.scrollLeft):MC=R$(),IC=q$(MC)}B$(iC=oC.cloneNode(!0),o.ghostClass,!1),B$(iC,o.fallbackClass,!0),B$(iC,o.dragClass,!0),D$(iC,"transition",""),D$(iC,"transform",""),D$(iC,"box-sizing","border-box"),D$(iC,"margin",0),D$(iC,"top",e.top),D$(iC,"left",e.left),D$(iC,"width",e.width),D$(iC,"height",e.height),D$(iC,"opacity","0.8"),D$(iC,"position",OC?"absolute":"fixed"),D$(iC,"zIndex","100000"),D$(iC,"pointerEvents","none"),rE.ghost=iC,t.appendChild(iC),D$(iC,"transform-origin",CC/parseInt(iC.style.width)*100+"% "+$C/parseInt(iC.style.height)*100+"%")}},_onDragStart:function(t,e){var o=this,n=t.dataTransfer,i=o.options;eC("dragStart",this,{evt:t}),rE.eventCanceled?this._onDrop():(eC("setupClone",this),rE.eventCanceled||((lC=Q$(oC)).removeAttribute("id"),lC.draggable=!1,lC.style["will-change"]="",this._hideClone(),B$(lC,this.options.chosenClass,!1),rE.clone=lC),o.cloneId=hE(function(){eC("clone",o),rE.eventCanceled||(o.options.removeCloneOnHide||aC.insertBefore(lC,oC),o._hideClone(),aE({sortable:o,name:"clone"}))}),!e&&B$(oC,i.dragClass,!0),e?(gC=!0,o._loopId=setInterval(o._emulateDragOver,50)):(P$(document,"mouseup",o._onDrop),P$(document,"touchend",o._onDrop),P$(document,"touchcancel",o._onDrop),n&&(n.effectAllowed="move",i.setData&&i.setData.call(o,n,oC)),I$(document,"drop",o),D$(oC,"transform","translateZ(0)")),_C=!0,o._dragStartId=hE(o._dragStarted.bind(o,e,t)),I$(document,"selectstart",o),EC=!0,window.getSelection().removeAllRanges(),Fk&&D$(document.body,"user-select","none"))},_onDragOver:function(t){var e,o,n,i,a=this.el,r=t.target,s=this.options,l=s.group,c=rE.active,u=mC===l,d=s.sort,h=fC||c,p=this,m=!1;if(!PC){if(void 0!==t.preventDefault&&t.cancelable&&t.preventDefault(),r=O$(r,s.draggable,a,!0),T("dragOver"),rE.eventCanceled)return m;if(oC.contains(t.target)||r.animated&&r.animatingX&&r.animatingY||p._ignoreWhileAnimating===r)return M(!1);if(gC=!1,c&&!s.disabled&&(u?d||(n=nC!==aC):fC===this||(this.lastPutMode=mC.checkPull(this,c,oC,t))&&l.checkPut(this,c,oC,t))){if(i="vertical"===this._getDirection(t,r),e=U$(oC),T("dragOverValid"),rE.eventCanceled)return m;if(n)return nC=aC,z(),this._hideClone(),T("revert"),rE.eventCanceled||(rC?aC.insertBefore(oC,rC):aC.appendChild(oC)),M(!0);var f=K$(a,s.draggable);if(!f||function(t,e,o){var n=U$(K$(o.el,o.options.draggable)),i=oE(o.el,o.options,iC);return e?t.clientX>i.right+10||t.clientY>n.bottom&&t.clientX>n.left:t.clientY>i.bottom+10||t.clientX>n.right&&t.clientY>n.top}(t,i,this)&&!f.animated){if(f===oC)return M(!1);if(f&&a===t.target&&(r=f),r&&(o=U$(r)),!1!==sE(aC,a,oC,e,r,o,t,!!r))return z(),f&&f.nextSibling?a.insertBefore(oC,f.nextSibling):a.appendChild(oC),nC=a,I(),M(!0)}else if(f&&function(t,e,o){var n=U$(F$(o.el,0,o.options,!0)),i=oE(o.el,o.options,iC);return e?t.clientX<i.left-10||t.clientY<n.top&&t.clientX<n.right:t.clientY<i.top-10||t.clientY<n.bottom&&t.clientX<n.left}(t,i,this)){var _=F$(a,0,s,!0);if(_===oC)return M(!1);if(o=U$(r=_),!1!==sE(aC,a,oC,e,r,o,t,!1))return z(),a.insertBefore(oC,_),nC=a,I(),M(!0)}else if(r.parentNode===a){o=U$(r);var g,v,y,b=oC.parentNode!==a,w=!RC(oC.animated&&oC.toRect||e,r.animated&&r.toRect||o,i),k=i?"top":"left",C=V$(r,"top","top")||V$(oC,"top","top"),$=C?C.scrollTop:void 0;if(xC!==r&&(v=o[k],SC=!1,TC=!w&&s.invertSwap||b),0!==(g=uE(t,r,o,i,w?1:s.swapThreshold,null==s.invertedSwapThreshold?s.swapThreshold:s.invertedSwapThreshold,TC,xC===r))){var E=G$(oC);do{E-=g,y=nC.children[E]}while(y&&("none"===D$(y,"display")||y===iC))}if(0===g||y===r)return M(!1);xC=r,AC=g;var x=r.nextElementSibling,A=!1,S=sE(aC,a,oC,e,r,o,t,A=1===g);if(!1!==S)return 1!==S&&-1!==S||(A=1===S),PC=!0,setTimeout(cE,30),z(),A&&!x?a.appendChild(oC):r.parentNode.insertBefore(oC,A?x:r),C&&J$(C,0,$-C.scrollTop),nC=oC.parentNode,void 0===v||TC||(zC=Math.abs(v-U$(r)[k])),I(),M(!0)}if(a.contains(oC))return M(!1)}return!1}function T(s,l){eC(s,p,S$({evt:t,isOwner:u,axis:i?"vertical":"horizontal",revert:n,dragRect:e,targetRect:o,canSort:d,fromSortable:h,target:r,completed:M,onMove:function(o,n){return sE(aC,a,oC,e,o,U$(o),t,n)},changed:I},l))}function z(){T("dragOverAnimationCapture"),p.captureAnimationState(),p!==h&&h.captureAnimationState()}function M(e){return T("dragOverCompleted",{insertion:e}),e&&(u?c._hideClone():c._showClone(p),p!==h&&(B$(oC,fC?fC.options.ghostClass:c.options.ghostClass,!1),B$(oC,s.ghostClass,!0)),fC!==p&&p!==rE.active?fC=p:p===rE.active&&fC&&(fC=null),h===p&&(p._ignoreWhileAnimating=r),p.animateAll(function(){T("dragOverAnimationComplete"),p._ignoreWhileAnimating=null}),p!==h&&(h.animateAll(),h._ignoreWhileAnimating=null)),(r===oC&&!oC.animated||r===a&&!r.animated)&&(xC=null),s.dragoverBubble||t.rootEl||r===document||(oC.parentNode[Xk]._isOutsideThisEl(t.target),!e&&GC(t)),!s.dragoverBubble&&t.stopPropagation&&t.stopPropagation(),m=!0}function I(){dC=G$(oC),pC=G$(oC,s.draggable),aE({sortable:p,name:"change",toEl:a,newIndex:dC,newDraggableIndex:pC,originalEvent:t})}},_ignoreWhileAnimating:null,_offMoveEvents:function(){P$(document,"mousemove",this._onTouchMove),P$(document,"touchmove",this._onTouchMove),P$(document,"pointermove",this._onTouchMove),P$(document,"dragover",GC),P$(document,"mousemove",GC),P$(document,"touchmove",GC)},_offUpEvents:function(){var t=this.el.ownerDocument;P$(t,"mouseup",this._onDrop),P$(t,"touchend",this._onDrop),P$(t,"pointerup",this._onDrop),P$(t,"pointercancel",this._onDrop),P$(t,"touchcancel",this._onDrop),P$(document,"selectstart",this)},_onDrop:function(t){var e=this.el,o=this.options;dC=G$(oC),pC=G$(oC,o.draggable),eC("drop",this,{evt:t}),nC=oC&&oC.parentNode,dC=G$(oC),pC=G$(oC,o.draggable),rE.eventCanceled||(_C=!1,TC=!1,SC=!1,clearInterval(this._loopId),clearTimeout(this._dragStartTimer),pE(this.cloneId),pE(this._dragStartId),this.nativeDraggable&&(P$(document,"drop",this),P$(e,"dragstart",this._onDragStart)),this._offMoveEvents(),this._offUpEvents(),Fk&&D$(document.body,"user-select",""),D$(oC,"transform",""),t&&(EC&&(t.cancelable&&t.preventDefault(),!o.dropBubble&&t.stopPropagation()),iC&&iC.parentNode&&iC.parentNode.removeChild(iC),(aC===nC||fC&&"clone"!==fC.lastPutMode)&&lC&&lC.parentNode&&lC.parentNode.removeChild(lC),oC&&(this.nativeDraggable&&P$(oC,"dragend",this),lE(oC),oC.style["will-change"]="",EC&&!_C&&B$(oC,fC?fC.options.ghostClass:this.options.ghostClass,!1),B$(oC,this.options.chosenClass,!1),aE({sortable:this,name:"unchoose",toEl:nC,newIndex:null,newDraggableIndex:null,originalEvent:t}),aC!==nC?(dC>=0&&(aE({rootEl:nC,name:"add",toEl:nC,fromEl:aC,originalEvent:t}),aE({sortable:this,name:"remove",toEl:nC,originalEvent:t}),aE({rootEl:nC,name:"sort",toEl:nC,fromEl:aC,originalEvent:t}),aE({sortable:this,name:"sort",toEl:nC,originalEvent:t})),fC&&fC.save()):dC!==uC&&dC>=0&&(aE({sortable:this,name:"update",toEl:nC,originalEvent:t}),aE({sortable:this,name:"sort",toEl:nC,originalEvent:t})),rE.active&&(null!=dC&&-1!==dC||(dC=uC,pC=hC),aE({sortable:this,name:"end",toEl:nC,originalEvent:t}),this.save())))),this._nulling()},_nulling:function(){eC("nulling",this),aC=oC=nC=iC=rC=lC=sC=cC=yC=bC=EC=dC=pC=uC=hC=xC=AC=fC=mC=rE.dragged=rE.ghost=rE.clone=rE.active=null;var t=this.el;jC.forEach(function(e){t.contains(e)&&(e.checked=!0)}),jC.length=wC=kC=0},handleEvent:function(t){switch(t.type){case"drop":case"dragend":this._onDrop(t);break;case"dragenter":case"dragover":oC&&(this._onDragOver(t),function(t){t.dataTransfer&&(t.dataTransfer.dropEffect="move"),t.cancelable&&t.preventDefault()}(t));break;case"selectstart":t.preventDefault()}},toArray:function(){for(var t,e=[],o=this.el.children,n=0,i=o.length,a=this.options;n<i;n++)O$(t=o[n],a.draggable,this.el,!1)&&e.push(t.getAttribute(a.dataIdAttr)||dE(t));return e},sort:function(t,e){var o={},n=this.el;this.toArray().forEach(function(t,e){var i=n.children[e];O$(i,this.options.draggable,n,!1)&&(o[t]=i)},this),e&&this.captureAnimationState(),t.forEach(function(t){o[t]&&(n.removeChild(o[t]),n.appendChild(o[t]))}),e&&this.animateAll()},save:function(){var t=this.options.store;t&&t.set&&t.set(this)},closest:function(t,e){return O$(t,e||this.options.draggable,this.el,!1)},option:function(t,e){var o=this.options;if(void 0===e)return o[t];var n=Qk.modifyOption(this,t,e);o[t]=void 0!==n?n:e,"group"===t&&VC(o)},destroy:function(){eC("destroy",this);var t=this.el;t[Xk]=null,P$(t,"mousedown",this._onTapStart),P$(t,"touchstart",this._onTapStart),P$(t,"pointerdown",this._onTapStart),this.nativeDraggable&&(P$(t,"dragover",this),P$(t,"dragenter",this)),Array.prototype.forEach.call(t.querySelectorAll("[draggable]"),function(t){t.removeAttribute("draggable")}),this._onDrop(),this._disableDelayedDragEvents(),vC.splice(vC.indexOf(this.el),1),this.el=t=null},_hideClone:function(){if(!cC){if(eC("hideClone",this),rE.eventCanceled)return;D$(lC,"display","none"),this.options.removeCloneOnHide&&lC.parentNode&&lC.parentNode.removeChild(lC),cC=!0}},_showClone:function(t){if("clone"===t.lastPutMode){if(cC){if(eC("showClone",this),rE.eventCanceled)return;oC.parentNode!=aC||this.options.group.revertClone?rC?aC.insertBefore(lC,rC):aC.appendChild(lC):aC.insertBefore(lC,oC),this.options.group.revertClone&&this.animate(oC,lC),D$(lC,"display",""),cC=!1}}else this._hideClone()}},NC&&I$(document,"touchmove",function(t){(rE.active||_C)&&t.cancelable&&t.preventDefault()}),rE.utils={on:I$,off:P$,css:D$,find:L$,is:function(t,e){return!!O$(t,e,t,!1)},extend:W$,throttle:Z$,closest:O$,toggleClass:B$,clone:Q$,index:G$,nextTick:hE,cancelNextTick:pE,detectDirection:LC,getChild:F$,expando:Xk},rE.get=function(t){return t[Xk]},rE.mount=function(){for(var t=arguments.length,e=new Array(t),o=0;o<t;o++)e[o]=arguments[o];e[0].constructor===Array&&(e=e[0]),e.forEach(function(t){if(!t.prototype||!t.prototype.constructor)throw"Sortable: Mounted plugin must be a constructor function, not ".concat({}.toString.call(t));t.utils&&(rE.utils=S$(S$({},rE.utils),t.utils)),Qk.mount(t)})},rE.create=function(t,e){return new rE(t,e)},rE.version="1.15.7",YC=[],ZC=!1,o$=Z$(function(t,e,o,n){if(e.scroll){var i,a=(t.touches?t.touches[0]:t).clientX,r=(t.touches?t.touches[0]:t).clientY,s=e.scrollSensitivity,l=e.scrollSpeed,c=R$(),u=!1;XC!==o&&(XC=o,fE(),WC=e.scroll,i=e.scrollFn,!0===WC&&(WC=Y$(o,!0)));var d=0,h=WC;do{var p=h,m=U$(p),f=m.top,_=m.bottom,g=m.left,v=m.right,y=m.width,b=m.height,w=void 0,k=void 0,C=p.scrollWidth,$=p.scrollHeight,E=D$(p),x=p.scrollLeft,A=p.scrollTop;p===c?(w=y<C&&("auto"===E.overflowX||"scroll"===E.overflowX||"visible"===E.overflowX),k=b<$&&("auto"===E.overflowY||"scroll"===E.overflowY||"visible"===E.overflowY)):(w=y<C&&("auto"===E.overflowX||"scroll"===E.overflowX),k=b<$&&("auto"===E.overflowY||"scroll"===E.overflowY));var S=w&&(Math.abs(v-a)<=s&&x+y<C)-(Math.abs(g-a)<=s&&!!x),T=k&&(Math.abs(_-r)<=s&&A+b<$)-(Math.abs(f-r)<=s&&!!A);if(!YC[d])for(var z=0;z<=d;z++)YC[z]||(YC[z]={});YC[d].vx==S&&YC[d].vy==T&&YC[d].el===p||(YC[d].el=p,YC[d].vx=S,YC[d].vy=T,clearInterval(YC[d].pid),0==S&&0==T||(u=!0,YC[d].pid=setInterval(function(){n&&0===this.layer&&rE.active._onTouchMove(t$);var e=YC[this.layer].vy?YC[this.layer].vy*l:0,o=YC[this.layer].vx?YC[this.layer].vx*l:0;"function"==typeof i&&"continue"!==i.call(rE.dragged.parentNode[Xk],o,e,t,t$,YC[this.layer].el)||J$(YC[this.layer].el,o,e)}.bind({layer:d}),24))),d++}while(e.bubbleScroll&&h!==c&&(h=Y$(h,!1)));ZC=u}},30),n$=function(t){var e=t.originalEvent,o=t.putSortable,n=t.dragEl,i=t.activeSortable,a=t.dispatchSortableEvent,r=t.hideGhostForTarget,s=t.unhideGhostForTarget;if(e){var l=o||i;r();var c=e.changedTouches&&e.changedTouches.length?e.changedTouches[0]:e,u=document.elementFromPoint(c.clientX,c.clientY);s(),l&&!l.el.contains(u)&&(a("spill"),this.onSpill({dragEl:n,putSortable:o}))}},gE.prototype={startIndex:null,dragStart:function(t){var e=t.oldDraggableIndex;this.startIndex=e},onSpill:function(t){var e=t.dragEl,o=t.putSortable;this.sortable.captureAnimationState(),o&&o.captureAnimationState();var n=F$(this.sortable.el,this.startIndex,this.options);n?this.sortable.el.insertBefore(e,n):this.sortable.el.appendChild(e),this.sortable.animateAll(),o&&o.animateAll()},drop:n$},x$(gE,{pluginName:"revertOnSpill"}),vE.prototype={onSpill:function(t){var e=t.dragEl,o=t.putSortable||this.sortable;o.captureAnimationState(),e.parentNode&&e.parentNode.removeChild(e),o.animateAll()},drop:n$},x$(vE,{pluginName:"removeOnSpill"}),i$=[vE,gE],r$=[],s$=[],u$=!1,d$=!1,h$=!1}),HE=kt(()=>{Vt(),Oe(),y$(),k$(),pi(),ec(),p_(),sk(),uv(),uk(),ic(),$E=new Set(["spacer"]),EE=class extends r_{constructor(...t){super(...t),this._attached=!1,this._renderEmptySortable=!1,this._selectorKey=0,this._translations=new Ds(this)}connectedCallback(){super.connectedCallback(),this._attached=!0}disconnectedCallback(){super.disconnectedCallback(),this._attached=!1}render(){if(!this.chips||!this.hass)return et;const t=this._translations.localize;return J`
      <h3>
        ${this.label||`${t("editor.chip.chip-picker.chips")} (${this.hass.localize("ui.panel.lovelace.editor.card.config.required")})`}
      </h3>
      <div class="chips">
        ${Nk([this.chips,this._renderEmptySortable],()=>this._renderEmptySortable?"":this.chips.map((e,o)=>J`
                  <div class="chip">
                    <div class="handle">
                      <ha-icon icon="mdi:drag"></ha-icon>
                    </div>
                    ${J`
                      <div class="special-row">
                        <div>
                          <span> ${this._renderChipLabel(e)}</span>
                          <span class="secondary">
                            ${this._renderChipSecondary(e)}
                          </span>
                        </div>
                      </div>
                    `}
                    ${$E.has(e.type)?et:J`
                          <ha-icon-button
                            .label=${t("editor.chip.chip-picker.edit")}
                            class="edit-icon"
                            .index=${o}
                            @click=${this._editChip}
                          >
                            <ha-icon icon="mdi:pencil"></ha-icon>
                          </ha-icon-button>
                        `}
                    <ha-icon-button
                      .label=${t("editor.chip.chip-picker.clear")}
                      class="remove-icon"
                      .index=${o}
                      @click=${this._removeChip}
                    >
                      <ha-icon icon="mdi:close"></ha-icon>
                    </ha-icon-button>
                  </div>
                `))}
      </div>
      ${Lk(this._selectorKey,J`<ha-selector
          .hass=${this.hass}
          .label=${t("editor.chip.chip-picker.add")}
          .value=${""}
          .selector=${{select:{options:Fg.map(e=>({value:e,label:t(`editor.chip.chip-picker.types.${e}`)})),mode:"dropdown"}}}
          @value-changed=${this._addChips}
        ></ha-selector>`)}
    `}updated(t){super.updated(t);const e=t.has("_attached"),o=t.has("chips");if(o||e){var n;if(e&&!this._attached)return null===(n=this._sortable)||void 0===n||n.destroy(),void(this._sortable=void 0);this._sortable||!this.chips?o&&this._handleChipsChanged():this._createSortable()}}async _handleChipsChanged(){var t=this;t._renderEmptySortable=!0,await t.updateComplete;const e=t.shadowRoot.querySelector(".chips");for(;e.lastElementChild;)e.removeChild(e.lastElementChild);t._renderEmptySortable=!1}async _createSortable(){var t=this;if(!CE){const t=await Promise.resolve().then(()=>(DE(),C$));(CE=t.Sortable).mount(t.OnSpill),CE.mount(t.AutoScroll())}t._sortable=new CE(t.shadowRoot.querySelector(".chips"),{animation:150,fallbackClass:"sortable-fallback",handle:".handle",onEnd:async e=>t._chipMoved(e)})}async _addChips(t){var e,o=this;const n=null!==(e=t.detail.value)&&void 0!==e?e:"";if(""===n)return;let i;"conditional"===n&&await nk();const a=Qw(n);i=a&&a.getStubConfig?await a.getStubConfig(o.hass):{type:n};const r=o.chips.concat(i);o._selectorKey++,ge(o,"chips-changed",{chips:r})}_chipMoved(t){if(t.oldIndex===t.newIndex)return;const e=this.chips.concat();e.splice(t.newIndex,0,e.splice(t.oldIndex,1)[0]),ge(this,"chips-changed",{chips:e})}_removeChip(t){const e=t.currentTarget.index,o=this.chips.concat();o.splice(e,1),ge(this,"chips-changed",{chips:o})}_editChip(t){const e=t.currentTarget.index;ge(this,"edit-detail-element",{subElementConfig:{index:e,type:"chip",elementConfig:this.chips[e]}})}_renderChipLabel(t){return(0,this._translations.localize)(`editor.chip.chip-picker.types.${t.type}`)}_renderChipSecondary(t){const e=this._translations.localize;var o,n;if("entity"in t&&t.entity)return`${null!==(o=null!==(n=this.getEntityName(t.entity))&&void 0!==n?n:t.entity)&&void 0!==o?o:""}`;if("chip"in t&&t.chip){const o=e(`editor.chip.chip-picker.types.${t.chip.type}`);return this._renderChipSecondary(t.chip)?`${this._renderChipSecondary(t.chip)} (via ${o})`:o}return""}getEntityName(t){if(!this.hass)return;const e=this.hass.states[t];return e?e.attributes.friendly_name:void 0}static get styles(){return[super.styles,ii,l`
        .chip {
          display: flex;
          align-items: center;
        }

        ha-icon {
          display: flex;
        }

        ha-select {
          width: 100%;
        }

        .chip .handle {
          padding-right: 8px;
          cursor: move;
        }

        .chip .handle > * {
          pointer-events: none;
        }

        .special-row {
          height: 60px;
          font-size: 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-grow: 1;
        }

        .special-row div {
          display: flex;
          flex-direction: column;
        }

        .remove-icon,
        .edit-icon {
          --mdc-icon-button-size: 36px;
          color: var(--secondary-text-color);
        }

        .secondary {
          font-size: 12px;
          color: var(--secondary-text-color);
        }
      `]}},oc([Kt({attribute:!1})],EE.prototype,"chips",void 0),oc([Kt()],EE.prototype,"label",void 0),oc([ne()],EE.prototype,"_attached",void 0),oc([ne()],EE.prototype,"_renderEmptySortable",void 0),oc([ne()],EE.prototype,"_selectorKey",void 0),EE=oc([Bt("mushroom-chips-card-chips-editor")],EE)}),LE=/* @__PURE__ */$t({ChipsCardEditor:()=>BE}),RE=kt(()=>{Vt(),Oe(),So(),pi(),og(),ng(),Q_(),p_(),tg(),g$(),HE(),_$(),ic(),oe(),xE=ko({type:bo("action"),icon:Co($o()),icon_color:Co($o()),tap_action:Co(ni),hold_action:Co(ni),double_tap_action:Co(ni)}),AE=ko({type:bo("back"),icon:Co($o()),icon_color:Co($o())}),SE=ko({type:bo("entity"),entity:Co($o()),name:Co(K_),content_info:Co($o()),icon:Co($o()),icon_color:Co($o()),use_entity_picture:Co(vo()),tap_action:Co(ni),hold_action:Co(ni),double_tap_action:Co(ni)}),TE=ko({type:bo("menu"),icon:Co($o()),icon_color:Co($o())}),zE=ko({type:bo("quickbar"),icon:Co($o()),mode:Co(yo(["command","device","entity"]))}),ME=ko({type:bo("weather"),entity:Co($o()),tap_action:Co(ni),hold_action:Co(ni),double_tap_action:Co(ni),show_temperature:Co(vo()),show_conditions:Co(vo())}),IE=ko({type:bo("conditional"),chip:Co(_o()),conditions:Co(go(_o()))}),PE=ko({type:bo("light"),entity:Co($o()),name:Co(K_),content_info:Co($o()),icon:Co($o()),use_light_color:Co(vo()),tap_action:Co(ni),hold_action:Co(ni),double_tap_action:Co(ni)}),jE=ko({type:bo("template"),entity:Co($o()),tap_action:Co(ni),hold_action:Co(ni),double_tap_action:Co(ni),content:Co($o()),icon:Co($o()),icon_color:Co($o()),picture:Co($o()),entity_id:Co(xo([$o(),go($o())]))}),NE=ko({type:bo("spacer")}),OE=po(q_,ko({chips:go(fo(t=>{if(t&&"object"==typeof t&&"type"in t)switch(t.type){case"action":return xE;case"back":return AE;case"entity":return SE;case"menu":return TE;case"quickbar":return zE;case"weather":return ME;case"conditional":return IE;case"light":return PE;case"template":return jE;case"spacer":return NE}return ko()})),alignment:Co($o())})),BE=class extends r_{constructor(...t){super(...t),this._translations=new U_(this)}setConfig(t){uo(t,OE),this._config=t}get _title(){return this._config.title||""}get _theme(){return this._config.theme||""}render(){var t;if(!this.hass||!this._config)return et;if(this._subElementEditorConfig)return J`
        <mushroom-sub-element-editor
          .hass=${this.hass}
          .config=${this._subElementEditorConfig}
          @go-back=${this._goBack}
          @config-changed=${this._handleSubElementChanged}
        >
        </mushroom-sub-element-editor>
      `;const e=this._translations.localize;return J`
      <div class="card-config">
        <ha-selector
          .hass=${this.hass}
          .label="${e("editor.card.chips.data.alignment")} (${this.hass.localize("ui.panel.lovelace.editor.card.config.optional")})"
          .value=${null!==(t=this._config.alignment)&&void 0!==t?t:""}
          .selector=${{select:{options:B_,mode:"dropdown",translation_key:"alignment"}}}
          .localizeValue=${this._translations.localizeValue}
          @value-changed=${this._alignmentChanged}
        ></ha-selector>
      </div>
      <mushroom-chips-card-chips-editor
        .hass=${this.hass}
        .chips=${this._config.chips}
        @chips-changed=${this._valueChanged}
        @edit-detail-element=${this._editDetailElement}
      ></mushroom-chips-card-chips-editor>
    `}_alignmentChanged(t){if(t.stopPropagation(),!this._config)return;const e=t.detail.value,o=ee({},this._config);e?o.alignment=e:delete o.alignment,ge(this,"config-changed",{config:o})}_valueChanged(t){var e,o,n;if(!this._config||!this.hass)return;const i=t.target,a=i.configValue||(null===(e=this._subElementEditorConfig)||void 0===e?void 0:e.type),r=null!==(o=null!==(n=i.checked)&&void 0!==n?n:t.detail.value)&&void 0!==o?o:i.value;if("chip"===a||t.detail&&t.detail.chips){const e=t.detail.chips||this._config.chips.concat();"chip"===a&&(r?e[this._subElementEditorConfig.index]=r:(e.splice(this._subElementEditorConfig.index,1),this._goBack()),this._subElementEditorConfig.elementConfig=r),this._config=ee(ee({},this._config),{},{chips:e})}else a&&(r?this._config=ee(ee({},this._config),{},{[a]:r}):(this._config=ee({},this._config),delete this._config[a]));ge(this,"config-changed",{config:this._config})}_handleSubElementChanged(t){var e;if(t.stopPropagation(),!this._config||!this.hass)return;const o=null===(e=this._subElementEditorConfig)||void 0===e?void 0:e.type,n=t.detail.config;if("chip"===o){const t=this._config.chips.concat();n?t[this._subElementEditorConfig.index]=n:(t.splice(this._subElementEditorConfig.index,1),this._goBack()),this._config=ee(ee({},this._config),{},{chips:t})}else o&&(""===n?(this._config=ee({},this._config),delete this._config[o]):this._config=ee(ee({},this._config),{},{[o]:n}));this._subElementEditorConfig=ee(ee({},this._subElementEditorConfig),{},{elementConfig:n}),ge(this,"config-changed",{config:this._config})}_editDetailElement(t){this._subElementEditorConfig=t.detail.subElementConfig}_goBack(){this._subElementEditorConfig=void 0}},oc([ne()],BE.prototype,"_config",void 0),oc([ne()],BE.prototype,"_subElementEditorConfig",void 0),BE=oc([Bt(Mk)],BE)});Vt(),Oe(),pi(),ec(),p_(),T_(),mg(),uk(),_$(),ic(),b_({type:zk,name:"Mushroom Chips Card",description:"Card with chips to display informations"});var UE,VE,FE,KE=class extends Nt{static async getConfigElement(){return await Promise.all([Promise.resolve().then(()=>(RE(),LE)),Jl()]),document.createElement(Mk)}static async getStubConfig(t){const e=await Promise.all([$g.getStubConfig(t)]);return{type:`custom:${zk}`,chips:e}}set hass(t){var e;const o=c_(this._hass),n=c_(t);o!==n&&this.toggleAttribute("dark-mode",n),this._hass=t,null===(e=this.shadowRoot)||void 0===e||e.querySelectorAll("div > *").forEach(e=>{e.hass=t})}getCardSize(){return 1}setConfig(t){this._config=t}render(){if(!this._config||!this._hass)return et;let t="";this._config.alignment&&(t=`align-${this._config.alignment}`);const e=Mo(this._hass);return J`
      <ha-card>
        <div class="chip-container ${t}" ?rtl=${e}>
          ${this._config.chips.map(t=>this.renderChip(t))}
        </div>
      </ha-card>
    `}renderChip(t){"conditional"===t.type&&nk();const e=lg(t);return e?(this._hass&&(e.hass=this._hass),e.editMode=this.editMode||this.preview,e.preview=this.preview||this.editMode,J`${e}`):et}static get styles(){return[r_.styles,l`
        ha-card {
          background: none;
          box-shadow: none;
          border-radius: 0;
          border: none;
        }
        .chip-container {
          display: flex;
          flex-direction: row;
          align-items: flex-start;
          justify-content: flex-start;
          flex-wrap: wrap;
          gap: var(--chip-spacing);
        }
        .chip-container.align-end {
          justify-content: flex-end;
        }
        .chip-container.align-center {
          justify-content: center;
        }
        .chip-container.align-justify {
          justify-content: space-between;
        }
      `]}};oc([Kt()],KE.prototype,"preview",void 0),oc([Kt()],KE.prototype,"editMode",void 0),oc([ne()],KE.prototype,"_config",void 0),KE=oc([Bt(zk)],KE);var GE=kt(()=>{z_(),VE=`${UE=`${w_}-climate-card`}-editor`,FE=["climate"]});GE();var qE={auto:"var(--rgb-state-climate-auto)",cool:"var(--rgb-state-climate-cool)",dry:"var(--rgb-state-climate-dry)",fan_only:"var(--rgb-state-climate-fan-only)",heat:"var(--rgb-state-climate-heat)",heat_cool:"var(--rgb-state-climate-heat-cool)",off:"var(--rgb-state-climate-off)"},YE={cooling:"var(--rgb-state-climate-cool)",drying:"var(--rgb-state-climate-dry)",heating:"var(--rgb-state-climate-heat)",idle:"var(--rgb-state-climate-idle)",off:"var(--rgb-state-climate-off)"},WE={auto:"mdi:thermostat-auto",cool:"mdi:snowflake",dry:"mdi:water-percent",fan_only:"mdi:fan",heat:"mdi:fire",heat_cool:"mdi:sun-snowflake-variant",off:"mdi:power"},XE={cooling:"mdi:snowflake",drying:"mdi:water-percent",heating:"mdi:fire",idle:"mdi:clock-outline",off:"mdi:power"};function ZE(t){var e;return null!==(e=qE[t])&&void 0!==e?e:qE.off}Vt(),Oe(),Re(),pi(),ic();var JE=class extends Nt{constructor(...t){super(...t),this.fill=!1}callService(t){t.stopPropagation();const e=t.target.mode;this.hass.callService("climate","set_hvac_mode",{entity_id:this.entity.entity_id,hvac_mode:e})}render(){const t=Mo(this.hass),e=this.entity.attributes.hvac_modes.filter(t=>{var e;return(null!==(e=this.modes)&&void 0!==e?e:[]).includes(t)}).sort(No);return J`
      <mushroom-button-group .fill=${this.fill} ?rtl=${t}>
        ${e.map(t=>this.renderModeButton(t))}
      </mushroom-button-group>
    `}renderModeButton(t){const e={},o="off"===t?"var(--rgb-grey)":ZE(t);return t===this.entity.state&&(e["--icon-color"]=`rgb(${o})`,e["--bg-color"]=`rgba(${o}, 0.2)`),J`
      <mushroom-button
        style=${fe(e)}
        .mode=${t}
        .disabled=${!qo(this.entity)}
        @click=${this.callService}
      >
        <ha-icon .icon=${n=t,null!==(i=WE[n])&&void 0!==i?i:"mdi:thermostat"}></ha-icon>
      </mushroom-button>
    `;var n,i}};oc([Kt({attribute:!1})],JE.prototype,"hass",void 0),oc([Kt({attribute:!1})],JE.prototype,"entity",void 0),oc([Kt({attribute:!1})],JE.prototype,"modes",void 0),oc([Kt()],JE.prototype,"fill",void 0),JE=oc([Bt("mushroom-climate-hvac-modes-control")],JE),Vt(),Oe(),He(),pi(),ic();var QE=class extends Nt{constructor(...t){super(...t),this.disabled=!1,this.formatOptions={},this.pending=!1,this.dispatchValue=t=>{this.pending=!1,this.dispatchEvent(new CustomEvent("change",{detail:{value:t}}))},this.debounceDispatchValue=this.dispatchValue}get _precision(){return xe(this._step)}get _step(){var t;return null!==(t=this.step)&&void 0!==t?t:1}_incrementValue(t){if(t.stopPropagation(),null==this.value)return;const e=Ee(this.value+this._step,this._precision);this._processNewValue(e)}_decrementValue(t){if(t.stopPropagation(),null==this.value)return;const e=Ee(this.value-this._step,this._precision);this._processNewValue(e)}firstUpdated(t){super.firstUpdated(t);const e=(t=>{const e=window.getComputedStyle(t).getPropertyValue("--input-number-debounce"),o=parseFloat(e);return isNaN(o)?2e3:o})(this.container);e&&(this.debounceDispatchValue=Io(this.dispatchValue,e))}_processNewValue(t){const e=Ce(t,this.min,this.max);this.value!==e&&(this.value=e,this.pending=!0),this.debounceDispatchValue(e)}render(){const t=null!=this.value?Se(this.value,this.locale,this.formatOptions):"-";return J`
      <div class="container" id="container">
        <button
          class="button minus"
          @click=${this._decrementValue}
          .disabled=${this.disabled}
        >
          <ha-icon icon="mdi:minus"></ha-icon>
        </button>
        <span
          class=${he({value:!0,pending:this.pending,disabled:this.disabled})}
        >
          ${t}
        </span>
        <button
          class="button plus"
          @click=${this._incrementValue}
          .disabled=${this.disabled}
        >
          <ha-icon icon="mdi:plus"></ha-icon>
        </button>
      </div>
    `}static get styles(){return l`
      :host {
        --text-color: var(--primary-text-color);
        --text-color-disabled: rgb(var(--rgb-disabled));
        --icon-color: var(--primary-text-color);
        --icon-color-disabled: rgb(var(--rgb-disabled));
        --bg-color: rgba(var(--rgb-primary-text-color), 0.05);
        --bg-color-disabled: rgba(var(--rgb-disabled), 0.2);
        height: var(--control-height);
        width: calc(var(--control-height) * var(--control-button-ratio) * 3);
        flex: none;
      }
      .container {
        box-sizing: border-box;
        width: 100%;
        height: 100%;
        padding: 6px;
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        border-radius: var(--control-border-radius);
        border: none;
        background-color: var(--bg-color);
        transition: background-color 280ms ease-in-out;
        height: var(--control-height);
        overflow: hidden;
      }
      .button {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        padding: 4px;
        border: none;
        background: none;
        cursor: pointer;
        border-radius: var(--control-border-radius);
        line-height: 0;
        height: 100%;
      }
      .minus {
        padding-right: 0;
      }
      .plus {
        padding-left: 0;
      }
      .button:disabled {
        cursor: not-allowed;
      }
      .button ha-icon {
        font-size: var(--control-height);
        --mdc-icon-size: var(--control-icon-size);
        color: var(--icon-color);
        pointer-events: none;
      }
      .button:disabled ha-icon {
        color: var(--icon-color-disabled);
      }
      .value {
        text-align: center;
        flex-grow: 1;
        flex-shrink: 0;
        flex-basis: 20px;
        font-weight: bold;
        color: var(--text-color);
      }
      .value.disabled {
        color: var(--text-color-disabled);
      }
      .value.pending {
        opacity: 0.5;
      }
    `}};oc([Kt({attribute:!1})],QE.prototype,"locale",void 0),oc([Kt({type:Boolean})],QE.prototype,"disabled",void 0),oc([Kt({attribute:!1,type:Number,reflect:!0})],QE.prototype,"value",void 0),oc([Kt({type:Number})],QE.prototype,"step",void 0),oc([Kt({type:Number})],QE.prototype,"min",void 0),oc([Kt({type:Number})],QE.prototype,"max",void 0),oc([Kt({attribute:!1})],QE.prototype,"formatOptions",void 0),oc([ne()],QE.prototype,"pending",void 0),oc([le("#container")],QE.prototype,"container",void 0),QE=oc([Bt("mushroom-input-number")],QE),Vt(),Oe(),Re(),pi(),ic();var tx,ex,ox=class extends Nt{constructor(...t){super(...t),this.fill=!1}get _stepSize(){return this.entity.attributes.target_temp_step?this.entity.attributes.target_temp_step:"°F"===this.hass.config.unit_system.temperature?1:.5}_supportsTarget(){return"climate"===ye(this.entity)&&be(this.entity,Oo.TARGET_TEMPERATURE)}_supportsTargetRange(){return"climate"===ye(this.entity)&&be(this.entity,Oo.TARGET_TEMPERATURE_RANGE)}onValueChange(t){const e=t.detail.value;this.hass.callService("climate","set_temperature",{entity_id:this.entity.entity_id,temperature:e})}onLowValueChange(t){const e=t.detail.value;this.hass.callService("climate","set_temperature",{entity_id:this.entity.entity_id,target_temp_low:e,target_temp_high:this.entity.attributes.target_temp_high})}onHighValueChange(t){const e=t.detail.value;this.hass.callService("climate","set_temperature",{entity_id:this.entity.entity_id,target_temp_low:this.entity.attributes.target_temp_low,target_temp_high:e})}render(){const t=Mo(this.hass),e=qo(this.entity),o=1===this._stepSize?{maximumFractionDigits:0}:{minimumFractionDigits:1,maximumFractionDigits:1},n=t=>({"--bg-color":`rgba(var(--rgb-state-climate-${t}), 0.05)`,"--icon-color":`rgb(var(--rgb-state-climate-${t}))`,"--text-color":`rgb(var(--rgb-state-climate-${t}))`}),i=this._supportsTarget(),a=this._supportsTargetRange(),r=null!=this.entity.attributes.temperature,s=null!=this.entity.attributes.target_temp_low&&null!=this.entity.attributes.target_temp_high,l=i&&r,c=!l&&a&&s;return J`
      <mushroom-button-group .fill=${this.fill} ?rtl=${t}>
        ${l?J`
              <mushroom-input-number
                .locale=${this.hass.locale}
                .value=${this.entity.attributes.temperature}
                .step=${this._stepSize}
                .min=${this.entity.attributes.min_temp}
                .max=${this.entity.attributes.max_temp}
                .disabled=${!e}
                .formatOptions=${o}
                @change=${this.onValueChange}
              ></mushroom-input-number>
            `:et}
        ${c?J`
              <mushroom-input-number
                style=${fe(n("heat"))}
                .locale=${this.hass.locale}
                .value=${this.entity.attributes.target_temp_low}
                .step=${this._stepSize}
                .min=${this.entity.attributes.min_temp}
                .max=${this.entity.attributes.max_temp}
                .disabled=${!e}
                .formatOptions=${o}
                @change=${this.onLowValueChange}
              ></mushroom-input-number
              ><mushroom-input-number
                style=${fe(n("cool"))}
                .locale=${this.hass.locale}
                .value=${this.entity.attributes.target_temp_high}
                .step=${this._stepSize}
                .min=${this.entity.attributes.min_temp}
                .max=${this.entity.attributes.max_temp}
                .disabled=${!e}
                .formatOptions=${o}
                @change=${this.onHighValueChange}
              ></mushroom-input-number>
            `:et}
      </mushroom-button-group>
    `}};oc([Kt({attribute:!1})],ox.prototype,"hass",void 0),oc([Kt({attribute:!1})],ox.prototype,"entity",void 0),oc([Kt()],ox.prototype,"fill",void 0),ox=oc([Bt("mushroom-climate-temperature-control")],ox);var nx,ix,ax=kt(()=>{So(),D_(),Q_(),og(),ng(),tx=["auto","heat_cool","heat","cool","dry","fan_only","off"],ex=po(q_,po(G_,O_,A_),ko({show_temperature_control:Co(vo()),hvac_modes:Co(go($o())),collapsible_controls:Co(vo())}))}),rx=/* @__PURE__ */$t({ClimateCardEditor:()=>ix}),sx=kt(()=>{Vt(),Oe(),So(),pi(),D_(),Q_(),p_(),tg(),eg(),ax(),ic(),nx=[{name:"entity",selector:{entity:{domain:FE}}},V_,{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},...L_(),{type:"grid",name:"",schema:[{name:"hvac_modes",selector:{select:{options:tx,mode:"dropdown",multiple:!0,translation_key:"hvac_modes"}}},{name:"show_temperature_control",selector:{boolean:{}}},{name:"collapsible_controls",selector:{boolean:{}}}]},...S_()],ix=class extends r_{constructor(...t){super(...t),this._translations=new U_(this,"card.climate")}setConfig(t){uo(t,ex),this._config=t}render(){return this.hass&&this._config?J`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${nx}
        .computeLabel=${this._translations.computeLabel}
        .localizeValue=${this._translations.localizeValue}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `:et}_valueChanged(t){ge(this,"config-changed",{config:t.detail.value})}},oc([ne()],ix.prototype,"_config",void 0),ix=oc([Bt(VE)],ix)});Vt(),Oe(),He(),Re(),pi(),ec(),ac(),_c(),ou(),vc(),yc(),bc(),T_(),__(),GE(),ic(),oe();var lx={temperature_control:"mdi:thermometer",hvac_mode_control:"mdi:thermostat"};b_({type:UE,name:"Mushroom Climate Card",description:"Card for climate entity"});var cx,ux,dx,hx=class extends g_{static async getConfigElement(){return await Promise.all([Promise.resolve().then(()=>(sx(),rx)),Jl()]),document.createElement(VE)}static async getStubConfig(t){const e=Object.keys(t.states).filter(t=>FE.includes(t.split(".")[0]));return{type:`custom:${UE}`,entity:e[0]}}get _controls(){if(!this._config||!this._stateObj)return[];const t=this._stateObj,e=[];var o;return(null!=(o=t).attributes.temperature||null!=o.attributes.target_temp_low&&null!=o.attributes.target_temp_high)&&this._config.show_temperature_control&&e.push("temperature_control"),((t,e)=>(t.attributes.hvac_modes||[]).some(t=>(null!=e?e:[]).includes(t)))(t,this._config.hvac_modes)&&e.push("hvac_mode_control"),e}get hasControls(){return this._controls.length>0}_onControlTap(t,e){e.stopPropagation(),this._activeControl=t}setConfig(t){super.setConfig(ee({tap_action:{action:"toggle"},hold_action:{action:"more-info"}},t)),this.updateActiveControl()}updated(t){super.updated(t),this.hass&&t.has("hass")&&this.updateActiveControl()}updateActiveControl(){const t=!!this._activeControl&&this._controls.includes(this._activeControl);this._activeControl=t?this._activeControl:this._controls[0]}_handleAction(t){jn(this,this.hass,this._config,t.detail.action)}render(){if(!this.hass||!this._config||!this._config.entity)return et;const t=this._stateObj;if(!t)return this.renderNotFound(this._config);const e=y_(this.hass,t,this._config.name),o=this._config.icon,n=wc(this._config),i=f_(t,n.icon_type);let a=this.hass.formatEntityState(t);if(null!=t.attributes.current_temperature){a+=` ⸱ ${this.hass.formatEntityAttributeValue(t,"current_temperature")}`}if(null!=t.attributes.current_humidity){a+=` ⸱ ${this.hass.formatEntityAttributeValue(t,"current_humidity")}`}const r=Mo(this.hass),s=(!this._config.collapsible_controls||Go(t))&&this._controls.length;return J`
      <ha-card
        class=${he({"fill-container":n.fill_container})}
      >
        <mushroom-card .appearance=${n} ?rtl=${r}>
          <mushroom-state-item
            ?rtl=${r}
            .appearance=${n}
            @action=${this._handleAction}
            .actionHandler=${Pn({hasHold:qn(this._config.hold_action),hasDoubleClick:qn(this._config.double_tap_action)})}
          >
            ${i?this.renderPicture(i):this.renderIcon(t,o)}
            ${this.renderBadge(t)}
            ${this.renderStateInfo(t,n,e,a)};
          </mushroom-state-item>
          ${s?J`
                <div class="actions" ?rtl=${r}>
                  ${this.renderActiveControl(t)}
                  ${this.renderOtherControls()}
                </div>
              `:et}
        </mushroom-card>
      </ha-card>
    `}renderIcon(t,e){const o=qo(t),n=ZE(t.state),i={};return i["--icon-color"]=`rgb(${n})`,i["--shape-color"]=`rgba(${n}, 0.2)`,J`
      <mushroom-shape-icon
        slot="icon"
        .disabled=${!o}
        style=${fe(i)}
      >
        <ha-state-icon
          .hass=${this.hass}
          .stateObj=${t}
          .icon=${e}
        ></ha-state-icon>
      </mushroom-shape-icon>
    `}renderBadge(t){return qo(t)?this.renderActionBadge(t):super.renderBadge(t)}renderActionBadge(t){const e=t.attributes.hvac_action;if(!e||"off"==e)return et;const o=null!==(n=YE[e])&&void 0!==n?n:YE.off;var n;const i=function(t){var e;return null!==(e=XE[t])&&void 0!==e?e:""}(e);return i?J`
      <mushroom-badge-icon
        slot="badge"
        .icon=${i}
        style=${fe({"--main-color":`rgb(${o})`})}
      ></mushroom-badge-icon>
    `:et}renderOtherControls(){return J`
      ${this._controls.filter(t=>t!=this._activeControl).map(t=>J`
          <mushroom-button @click=${e=>this._onControlTap(t,e)}>
            <ha-icon .icon=${lx[t]}></ha-icon>
          </mushroom-button>
        `)}
    `}renderActiveControl(t){var e;const o=null!==(e=this._config.hvac_modes)&&void 0!==e?e:[],n=wc(this._config);switch(this._activeControl){case"temperature_control":return J`
          <mushroom-climate-temperature-control
            .hass=${this.hass}
            .entity=${t}
            .fill=${"horizontal"!==n.layout}
          ></mushroom-climate-temperature-control>
        `;case"hvac_mode_control":return J`
          <mushroom-climate-hvac-modes-control
            .hass=${this.hass}
            .entity=${t}
            .modes=${o}
            .fill=${"horizontal"!==n.layout}
          ></mushroom-climate-hvac-modes-control>
        `;default:return et}}static get styles(){return[super.styles,v_,l`
        mushroom-state-item {
          cursor: pointer;
        }
        mushroom-climate-temperature-control,
        mushroom-climate-hvac-modes-control {
          flex: 1;
        }
      `]}};oc([ne()],hx.prototype,"_activeControl",void 0),hx=oc([Bt(UE)],hx);var px=kt(()=>{z_(),ux=`${cx=`${w_}-cover-card`}-editor`,dx=["cover"]});px();Vt(),Oe(),pi(),ic();var mx=class extends Nt{constructor(...t){super(...t),this.fill=!1}_onOpenTap(t){t.stopPropagation(),this.hass.callService("cover","open_cover",{entity_id:this.entity.entity_id})}_onCloseTap(t){t.stopPropagation(),this.hass.callService("cover","close_cover",{entity_id:this.entity.entity_id})}_onStopTap(t){t.stopPropagation(),this.hass.callService("cover","stop_cover",{entity_id:this.entity.entity_id})}get openDisabled(){const t=!0===this.entity.attributes.assumed_state;return((void 0!==(e=this.entity).attributes.current_position?100===e.attributes.current_position:"open"===e.state)||function(t){return"opening"===t.state}(this.entity))&&!t;var e}get closedDisabled(){const t=!0===this.entity.attributes.assumed_state;return((void 0!==(e=this.entity).attributes.current_position?0===e.attributes.current_position:"closed"===e.state)||function(t){return"closing"===t.state}(this.entity))&&!t;var e}render(){const t=Mo(this.hass);return J`
      <mushroom-button-group .fill=${this.fill} ?rtl=${t}>
        ${be(this.entity,1)?J`
              <mushroom-button
                .disabled=${!qo(this.entity)||this.openDisabled}
                @click=${this._onOpenTap}
              >
                <ha-icon .icon=${(t=>{switch(t.attributes.device_class){case"awning":case"curtain":case"door":case"gate":return"mdi:arrow-expand-horizontal";default:return"mdi:arrow-up"}})(this.entity)}></ha-icon>
              </mushroom-button>
            `:void 0}
        ${be(this.entity,8)?J`
              <mushroom-button
                .disabled=${!qo(this.entity)}
                @click=${this._onStopTap}
              >
                <ha-icon icon="mdi:stop"></ha-icon>
              </mushroom-button>
            `:void 0}
        ${be(this.entity,2)?J`
              <mushroom-button
                .disabled=${!qo(this.entity)||this.closedDisabled}
                @click=${this._onCloseTap}
              >
                <ha-icon .icon=${(t=>{switch(t.attributes.device_class){case"awning":case"curtain":case"door":case"gate":return"mdi:arrow-collapse-horizontal";default:return"mdi:arrow-down"}})(this.entity)}></ha-icon>
              </mushroom-button>
            `:void 0}
      </mushroom-button-group>
    `}};oc([Kt({attribute:!1})],mx.prototype,"hass",void 0),oc([Kt({attribute:!1})],mx.prototype,"entity",void 0),oc([Kt()],mx.prototype,"fill",void 0),mx=oc([Bt("mushroom-cover-buttons-control")],mx);var fx=/* @__PURE__ */Ct((t,e)=>{!function(t,o,n,i){var a,r=["","webkit","Moz","MS","ms","o"],s=o.createElement("div"),l=Math.round,c=Math.abs,u=Date.now;function d(t,e,o){return setTimeout(v(t,o),e)}function h(t,e,o){return!!Array.isArray(t)&&(p(t,o[e],o),!0)}function p(t,e,o){var n;if(t)if(t.forEach)t.forEach(e,o);else if(t.length!==i)for(n=0;n<t.length;)e.call(o,t[n],n,t),n++;else for(n in t)t.hasOwnProperty(n)&&e.call(o,t[n],n,t)}function m(e,o,n){var i="DEPRECATED METHOD: "+o+"\n"+n+" AT \n";return function(){var o=/* @__PURE__ */new Error("get-stack-trace"),n=o&&o.stack?o.stack.replace(/^[^\(]+?[\n$]/gm,"").replace(/^\s+at\s+/gm,"").replace(/^Object.<anonymous>\s*\(/gm,"{anonymous}()@"):"Unknown Stack Trace",a=t.console&&(t.console.warn||t.console.log);return a&&a.call(t.console,i,n),e.apply(this,arguments)}}a="function"!=typeof Object.assign?function(t){if(t===i||null===t)throw new TypeError("Cannot convert undefined or null to object");for(var e=Object(t),o=1;o<arguments.length;o++){var n=arguments[o];if(n!==i&&null!==n)for(var a in n)n.hasOwnProperty(a)&&(e[a]=n[a])}return e}:Object.assign;var f=m(function(t,e,o){for(var n=Object.keys(e),a=0;a<n.length;)(!o||o&&t[n[a]]===i)&&(t[n[a]]=e[n[a]]),a++;return t},"extend","Use `assign`."),_=m(function(t,e){return f(t,e,!0)},"merge","Use `assign`.");function g(t,e,o){var n=e.prototype,i=t.prototype=Object.create(n);i.constructor=t,i._super=n,o&&a(i,o)}function v(t,e){return function(){return t.apply(e,arguments)}}function y(t,e){return"function"==typeof t?t.apply(e&&e[0]||i,e):t}function b(t,e){return t===i?e:t}function w(t,e,o){p(E(e),function(e){t.addEventListener(e,o,!1)})}function k(t,e,o){p(E(e),function(e){t.removeEventListener(e,o,!1)})}function C(t,e){for(;t;){if(t==e)return!0;t=t.parentNode}return!1}function $(t,e){return t.indexOf(e)>-1}function E(t){return t.trim().split(/\s+/g)}function x(t,e,o){if(t.indexOf&&!o)return t.indexOf(e);for(var n=0;n<t.length;){if(o&&t[n][o]==e||!o&&t[n]===e)return n;n++}return-1}function A(t){return Array.prototype.slice.call(t,0)}function S(t,e,o){for(var n=[],i=[],a=0;a<t.length;){var r=e?t[a][e]:t[a];x(i,r)<0&&n.push(t[a]),i[a]=r,a++}return o&&(n=e?n.sort(function(t,o){return t[e]>o[e]}):n.sort()),n}function T(t,e){for(var o,n,a=e[0].toUpperCase()+e.slice(1),s=0;s<r.length;){if((n=(o=r[s])?o+a:e)in t)return n;s++}return i}var z=1;function M(e){var o=e.ownerDocument||e;return o.defaultView||o.parentWindow||t}var I="ontouchstart"in t,P=T(t,"PointerEvent")!==i,j=I&&/mobile|tablet|ip(ad|hone|od)|android/i.test(navigator.userAgent),N="touch",O="mouse",B=24,D=["x","y"],H=["clientX","clientY"];function L(t,e){var o=this;this.manager=t,this.callback=e,this.element=t.element,this.target=t.options.inputTarget,this.domHandler=function(e){y(t.options.enable,[t])&&o.handler(e)},this.init()}function R(t,e,o){var n=o.pointers.length,a=o.changedPointers.length,r=1&e&&n-a===0,s=12&e&&n-a===0;o.isFirst=!!r,o.isFinal=!!s,r&&(t.session={}),o.eventType=e,function(t,e){var o=t.session,n=e.pointers,a=n.length;o.firstInput||(o.firstInput=U(e));a>1&&!o.firstMultiple?o.firstMultiple=U(e):1===a&&(o.firstMultiple=!1);var r=o.firstInput,s=o.firstMultiple,l=s?s.center:r.center,d=e.center=V(n);e.timeStamp=u(),e.deltaTime=e.timeStamp-r.timeStamp,e.angle=q(l,d),e.distance=G(l,d),function(t,e){var o=e.center,n=t.offsetDelta||{},i=t.prevDelta||{},a=t.prevInput||{};1!==e.eventType&&4!==a.eventType||(i=t.prevDelta={x:a.deltaX||0,y:a.deltaY||0},n=t.offsetDelta={x:o.x,y:o.y});e.deltaX=i.x+(o.x-n.x),e.deltaY=i.y+(o.y-n.y)}(o,e),e.offsetDirection=K(e.deltaX,e.deltaY);var h=F(e.deltaTime,e.deltaX,e.deltaY);e.overallVelocityX=h.x,e.overallVelocityY=h.y,e.overallVelocity=c(h.x)>c(h.y)?h.x:h.y,e.scale=s?(p=s.pointers,m=n,G(m[0],m[1],H)/G(p[0],p[1],H)):1,e.rotation=s?function(t,e){return q(e[1],e[0],H)+q(t[1],t[0],H)}(s.pointers,n):0,e.maxPointers=o.prevInput?e.pointers.length>o.prevInput.maxPointers?e.pointers.length:o.prevInput.maxPointers:e.pointers.length,function(t,e){var o,n,a,r,s=t.lastInterval||e,l=e.timeStamp-s.timeStamp;if(8!=e.eventType&&(l>25||s.velocity===i)){var u=e.deltaX-s.deltaX,d=e.deltaY-s.deltaY,h=F(l,u,d);n=h.x,a=h.y,o=c(h.x)>c(h.y)?h.x:h.y,r=K(u,d),t.lastInterval=e}else o=s.velocity,n=s.velocityX,a=s.velocityY,r=s.direction;e.velocity=o,e.velocityX=n,e.velocityY=a,e.direction=r}(o,e);var p,m;var f=t.element;C(e.srcEvent.target,f)&&(f=e.srcEvent.target);e.target=f}(t,o),t.emit("hammer.input",o),t.recognize(o),t.session.prevInput=o}function U(t){for(var e=[],o=0;o<t.pointers.length;)e[o]={clientX:l(t.pointers[o].clientX),clientY:l(t.pointers[o].clientY)},o++;return{timeStamp:u(),pointers:e,center:V(e),deltaX:t.deltaX,deltaY:t.deltaY}}function V(t){var e=t.length;if(1===e)return{x:l(t[0].clientX),y:l(t[0].clientY)};for(var o=0,n=0,i=0;i<e;)o+=t[i].clientX,n+=t[i].clientY,i++;return{x:l(o/e),y:l(n/e)}}function F(t,e,o){return{x:e/t||0,y:o/t||0}}function K(t,e){return t===e?1:c(t)>=c(e)?t<0?2:4:e<0?8:16}function G(t,e,o){o||(o=D);var n=e[o[0]]-t[o[0]],i=e[o[1]]-t[o[1]];return Math.sqrt(n*n+i*i)}function q(t,e,o){o||(o=D);var n=e[o[0]]-t[o[0]],i=e[o[1]]-t[o[1]];return 180*Math.atan2(i,n)/Math.PI}L.prototype={handler:function(){},init:function(){this.evEl&&w(this.element,this.evEl,this.domHandler),this.evTarget&&w(this.target,this.evTarget,this.domHandler),this.evWin&&w(M(this.element),this.evWin,this.domHandler)},destroy:function(){this.evEl&&k(this.element,this.evEl,this.domHandler),this.evTarget&&k(this.target,this.evTarget,this.domHandler),this.evWin&&k(M(this.element),this.evWin,this.domHandler)}};var Y={mousedown:1,mousemove:2,mouseup:4},W="mousedown",X="mousemove mouseup";function Z(){this.evEl=W,this.evWin=X,this.pressed=!1,L.apply(this,arguments)}g(Z,L,{handler:function(t){var e=Y[t.type];1&e&&0===t.button&&(this.pressed=!0),2&e&&1!==t.which&&(e=4),this.pressed&&(4&e&&(this.pressed=!1),this.callback(this.manager,e,{pointers:[t],changedPointers:[t],pointerType:O,srcEvent:t}))}});var J={pointerdown:1,pointermove:2,pointerup:4,pointercancel:8,pointerout:8},Q={2:N,3:"pen",4:O,5:"kinect"},tt="pointerdown",et="pointermove pointerup pointercancel";function ot(){this.evEl=tt,this.evWin=et,L.apply(this,arguments),this.store=this.manager.session.pointerEvents=[]}t.MSPointerEvent&&!t.PointerEvent&&(tt="MSPointerDown",et="MSPointerMove MSPointerUp MSPointerCancel"),g(ot,L,{handler:function(t){var e=this.store,o=!1,n=J[t.type.toLowerCase().replace("ms","")],i=Q[t.pointerType]||t.pointerType,a=i==N,r=x(e,t.pointerId,"pointerId");1&n&&(0===t.button||a)?r<0&&(e.push(t),r=e.length-1):12&n&&(o=!0),r<0||(e[r]=t,this.callback(this.manager,n,{pointers:e,changedPointers:[t],pointerType:i,srcEvent:t}),o&&e.splice(r,1))}});var nt={touchstart:1,touchmove:2,touchend:4,touchcancel:8};function it(){this.evTarget="touchstart",this.evWin="touchstart touchmove touchend touchcancel",this.started=!1,L.apply(this,arguments)}function at(t,e){var o=A(t.touches),n=A(t.changedTouches);return 12&e&&(o=S(o.concat(n),"identifier",!0)),[o,n]}g(it,L,{handler:function(t){var e=nt[t.type];if(1===e&&(this.started=!0),this.started){var o=at.call(this,t,e);12&e&&o[0].length-o[1].length===0&&(this.started=!1),this.callback(this.manager,e,{pointers:o[0],changedPointers:o[1],pointerType:N,srcEvent:t})}}});var rt={touchstart:1,touchmove:2,touchend:4,touchcancel:8},st="touchstart touchmove touchend touchcancel";function lt(){this.evTarget=st,this.targetIds={},L.apply(this,arguments)}function ct(t,e){var o=A(t.touches),n=this.targetIds;if(3&e&&1===o.length)return n[o[0].identifier]=!0,[o,o];var i,a,r=A(t.changedTouches),s=[],l=this.target;if(a=o.filter(function(t){return C(t.target,l)}),1===e)for(i=0;i<a.length;)n[a[i].identifier]=!0,i++;for(i=0;i<r.length;)n[r[i].identifier]&&s.push(r[i]),12&e&&delete n[r[i].identifier],i++;return s.length?[S(a.concat(s),"identifier",!0),s]:void 0}g(lt,L,{handler:function(t){var e=rt[t.type],o=ct.call(this,t,e);o&&this.callback(this.manager,e,{pointers:o[0],changedPointers:o[1],pointerType:N,srcEvent:t})}});function ut(){L.apply(this,arguments);var t=v(this.handler,this);this.touch=new lt(this.manager,t),this.mouse=new Z(this.manager,t),this.primaryTouch=null,this.lastTouches=[]}function dt(t,e){1&t?(this.primaryTouch=e.changedPointers[0].identifier,ht.call(this,e)):12&t&&ht.call(this,e)}function ht(t){var e=t.changedPointers[0];if(e.identifier===this.primaryTouch){var o={x:e.clientX,y:e.clientY};this.lastTouches.push(o);var n=this.lastTouches;setTimeout(function(){var t=n.indexOf(o);t>-1&&n.splice(t,1)},2500)}}function pt(t){for(var e=t.srcEvent.clientX,o=t.srcEvent.clientY,n=0;n<this.lastTouches.length;n++){var i=this.lastTouches[n],a=Math.abs(e-i.x),r=Math.abs(o-i.y);if(a<=25&&r<=25)return!0}return!1}g(ut,L,{handler:function(t,e,o){var n=o.pointerType==N,i=o.pointerType==O;if(!(i&&o.sourceCapabilities&&o.sourceCapabilities.firesTouchEvents)){if(n)dt.call(this,e,o);else if(i&&pt.call(this,o))return;this.callback(t,e,o)}},destroy:function(){this.touch.destroy(),this.mouse.destroy()}});var mt=T(s.style,"touchAction"),ft=mt!==i,_t="compute",gt="auto",vt="manipulation",yt="none",bt="pan-x",wt="pan-y",kt=function(){if(!ft)return!1;var e={},o=t.CSS&&t.CSS.supports;return["auto","manipulation","pan-y","pan-x","pan-x pan-y","none"].forEach(function(n){e[n]=!o||t.CSS.supports("touch-action",n)}),e}();function Ct(t,e){this.manager=t,this.set(e)}Ct.prototype={set:function(t){t==_t&&(t=this.compute()),ft&&this.manager.element.style&&kt[t]&&(this.manager.element.style[mt]=t),this.actions=t.toLowerCase().trim()},update:function(){this.set(this.manager.options.touchAction)},compute:function(){var t=[];return p(this.manager.recognizers,function(e){y(e.options.enable,[e])&&(t=t.concat(e.getTouchAction()))}),function(t){if($(t,yt))return yt;var e=$(t,bt),o=$(t,wt);return e&&o?yt:e||o?e?bt:wt:$(t,vt)?vt:gt}(t.join(" "))},preventDefaults:function(t){var e=t.srcEvent,o=t.offsetDirection;if(this.manager.session.prevented)e.preventDefault();else{var n=this.actions,i=$(n,yt)&&!kt[yt],a=$(n,wt)&&!kt[wt],r=$(n,bt)&&!kt[bt];if(i){var s=1===t.pointers.length,l=t.distance<2,c=t.deltaTime<250;if(s&&l&&c)return}if(!r||!a)return i||a&&6&o||r&&o&B?this.preventSrc(e):void 0}},preventSrc:function(t){this.manager.session.prevented=!0,t.preventDefault()}};var $t=32;function Et(t){this.options=a({},this.defaults,t||{}),this.id=z++,this.manager=null,this.options.enable=b(this.options.enable,!0),this.state=1,this.simultaneous={},this.requireFail=[]}function xt(t){return 16&t?"cancel":8&t?"end":4&t?"move":2&t?"start":""}function At(t){return 16==t?"down":8==t?"up":2==t?"left":4==t?"right":""}function St(t,e){var o=e.manager;return o?o.get(t):t}function Tt(){Et.apply(this,arguments)}function zt(){Tt.apply(this,arguments),this.pX=null,this.pY=null}function Mt(){Tt.apply(this,arguments)}function It(){Et.apply(this,arguments),this._timer=null,this._input=null}function Pt(){Tt.apply(this,arguments)}function jt(){Tt.apply(this,arguments)}function Nt(){Et.apply(this,arguments),this.pTime=!1,this.pCenter=!1,this._timer=null,this._input=null,this.count=0}function Ot(t,e){return(e=e||{}).recognizers=b(e.recognizers,Ot.defaults.preset),new Bt(t,e)}Et.prototype={defaults:{},set:function(t){return a(this.options,t),this.manager&&this.manager.touchAction.update(),this},recognizeWith:function(t){if(h(t,"recognizeWith",this))return this;var e=this.simultaneous;return e[(t=St(t,this)).id]||(e[t.id]=t,t.recognizeWith(this)),this},dropRecognizeWith:function(t){return h(t,"dropRecognizeWith",this)||(t=St(t,this),delete this.simultaneous[t.id]),this},requireFailure:function(t){if(h(t,"requireFailure",this))return this;var e=this.requireFail;return-1===x(e,t=St(t,this))&&(e.push(t),t.requireFailure(this)),this},dropRequireFailure:function(t){if(h(t,"dropRequireFailure",this))return this;t=St(t,this);var e=x(this.requireFail,t);return e>-1&&this.requireFail.splice(e,1),this},hasRequireFailures:function(){return this.requireFail.length>0},canRecognizeWith:function(t){return!!this.simultaneous[t.id]},emit:function(t){var e=this,o=this.state;function n(o){e.manager.emit(o,t)}o<8&&n(e.options.event+xt(o)),n(e.options.event),t.additionalEvent&&n(t.additionalEvent),o>=8&&n(e.options.event+xt(o))},tryEmit:function(t){if(this.canEmit())return this.emit(t);this.state=$t},canEmit:function(){for(var t=0;t<this.requireFail.length;){if(!(33&this.requireFail[t].state))return!1;t++}return!0},recognize:function(t){var e=a({},t);if(!y(this.options.enable,[this,e]))return this.reset(),void(this.state=$t);56&this.state&&(this.state=1),this.state=this.process(e),30&this.state&&this.tryEmit(e)},process:function(t){},getTouchAction:function(){},reset:function(){}},g(Tt,Et,{defaults:{pointers:1},attrTest:function(t){var e=this.options.pointers;return 0===e||t.pointers.length===e},process:function(t){var e=this.state,o=t.eventType,n=6&e,i=this.attrTest(t);return n&&(8&o||!i)?16|e:n||i?4&o?8|e:2&e?4|e:2:$t}}),g(zt,Tt,{defaults:{event:"pan",threshold:10,pointers:1,direction:30},getTouchAction:function(){var t=this.options.direction,e=[];return 6&t&&e.push(wt),t&B&&e.push(bt),e},directionTest:function(t){var e=this.options,o=!0,n=t.distance,i=t.direction,a=t.deltaX,r=t.deltaY;return i&e.direction||(6&e.direction?(i=0===a?1:a<0?2:4,o=a!=this.pX,n=Math.abs(t.deltaX)):(i=0===r?1:r<0?8:16,o=r!=this.pY,n=Math.abs(t.deltaY))),t.direction=i,o&&n>e.threshold&&i&e.direction},attrTest:function(t){return Tt.prototype.attrTest.call(this,t)&&(2&this.state||!(2&this.state)&&this.directionTest(t))},emit:function(t){this.pX=t.deltaX,this.pY=t.deltaY;var e=At(t.direction);e&&(t.additionalEvent=this.options.event+e),this._super.emit.call(this,t)}}),g(Mt,Tt,{defaults:{event:"pinch",threshold:0,pointers:2},getTouchAction:function(){return[yt]},attrTest:function(t){return this._super.attrTest.call(this,t)&&(Math.abs(t.scale-1)>this.options.threshold||2&this.state)},emit:function(t){if(1!==t.scale){var e=t.scale<1?"in":"out";t.additionalEvent=this.options.event+e}this._super.emit.call(this,t)}}),g(It,Et,{defaults:{event:"press",pointers:1,time:251,threshold:9},getTouchAction:function(){return[gt]},process:function(t){var e=this.options,o=t.pointers.length===e.pointers,n=t.distance<e.threshold,i=t.deltaTime>e.time;if(this._input=t,!n||!o||12&t.eventType&&!i)this.reset();else if(1&t.eventType)this.reset(),this._timer=d(function(){this.state=8,this.tryEmit()},e.time,this);else if(4&t.eventType)return 8;return $t},reset:function(){clearTimeout(this._timer)},emit:function(t){8===this.state&&(t&&4&t.eventType?this.manager.emit(this.options.event+"up",t):(this._input.timeStamp=u(),this.manager.emit(this.options.event,this._input)))}}),g(Pt,Tt,{defaults:{event:"rotate",threshold:0,pointers:2},getTouchAction:function(){return[yt]},attrTest:function(t){return this._super.attrTest.call(this,t)&&(Math.abs(t.rotation)>this.options.threshold||2&this.state)}}),g(jt,Tt,{defaults:{event:"swipe",threshold:10,velocity:.3,direction:30,pointers:1},getTouchAction:function(){return zt.prototype.getTouchAction.call(this)},attrTest:function(t){var e,o=this.options.direction;return 30&o?e=t.overallVelocity:6&o?e=t.overallVelocityX:o&B&&(e=t.overallVelocityY),this._super.attrTest.call(this,t)&&o&t.offsetDirection&&t.distance>this.options.threshold&&t.maxPointers==this.options.pointers&&c(e)>this.options.velocity&&4&t.eventType},emit:function(t){var e=At(t.offsetDirection);e&&this.manager.emit(this.options.event+e,t),this.manager.emit(this.options.event,t)}}),g(Nt,Et,{defaults:{event:"tap",pointers:1,taps:1,interval:300,time:250,threshold:9,posThreshold:10},getTouchAction:function(){return[vt]},process:function(t){var e=this.options,o=t.pointers.length===e.pointers,n=t.distance<e.threshold,i=t.deltaTime<e.time;if(this.reset(),1&t.eventType&&0===this.count)return this.failTimeout();if(n&&i&&o){if(4!=t.eventType)return this.failTimeout();var a=!this.pTime||t.timeStamp-this.pTime<e.interval,r=!this.pCenter||G(this.pCenter,t.center)<e.posThreshold;if(this.pTime=t.timeStamp,this.pCenter=t.center,r&&a?this.count+=1:this.count=1,this._input=t,this.count%e.taps===0)return this.hasRequireFailures()?(this._timer=d(function(){this.state=8,this.tryEmit()},e.interval,this),2):8}return $t},failTimeout:function(){return this._timer=d(function(){this.state=$t},this.options.interval,this),$t},reset:function(){clearTimeout(this._timer)},emit:function(){8==this.state&&(this._input.tapCount=this.count,this.manager.emit(this.options.event,this._input))}}),Ot.VERSION="2.0.7",Ot.defaults={domEvents:!1,touchAction:_t,enable:!0,inputTarget:null,inputClass:null,preset:[[Pt,{enable:!1}],[Mt,{enable:!1},["rotate"]],[jt,{direction:6}],[zt,{direction:6},["swipe"]],[Nt],[Nt,{event:"doubletap",taps:2},["tap"]],[It]],cssProps:{userSelect:"none",touchSelect:"none",touchCallout:"none",contentZooming:"none",userDrag:"none",tapHighlightColor:"rgba(0,0,0,0)"}};function Bt(t,e){var o;this.options=a({},Ot.defaults,e||{}),this.options.inputTarget=this.options.inputTarget||t,this.handlers={},this.session={},this.recognizers=[],this.oldCssProps={},this.element=t,this.input=new((o=this).options.inputClass||(P?ot:j?lt:I?ut:Z))(o,R),this.touchAction=new Ct(this,this.options.touchAction),Dt(this,!0),p(this.options.recognizers,function(t){var e=this.add(new t[0](t[1]));t[2]&&e.recognizeWith(t[2]),t[3]&&e.requireFailure(t[3])},this)}function Dt(t,e){var o,n=t.element;n.style&&(p(t.options.cssProps,function(i,a){o=T(n.style,a),e?(t.oldCssProps[o]=n.style[o],n.style[o]=i):n.style[o]=t.oldCssProps[o]||""}),e||(t.oldCssProps={}))}Bt.prototype={set:function(t){return a(this.options,t),t.touchAction&&this.touchAction.update(),t.inputTarget&&(this.input.destroy(),this.input.target=t.inputTarget,this.input.init()),this},stop:function(t){this.session.stopped=t?2:1},recognize:function(t){var e=this.session;if(!e.stopped){var o;this.touchAction.preventDefaults(t);var n=this.recognizers,i=e.curRecognizer;(!i||i&&8&i.state)&&(i=e.curRecognizer=null);for(var a=0;a<n.length;)o=n[a],2===e.stopped||i&&o!=i&&!o.canRecognizeWith(i)?o.reset():o.recognize(t),!i&&14&o.state&&(i=e.curRecognizer=o),a++}},get:function(t){if(t instanceof Et)return t;for(var e=this.recognizers,o=0;o<e.length;o++)if(e[o].options.event==t)return e[o];return null},add:function(t){if(h(t,"add",this))return this;var e=this.get(t.options.event);return e&&this.remove(e),this.recognizers.push(t),t.manager=this,this.touchAction.update(),t},remove:function(t){if(h(t,"remove",this))return this;if(t=this.get(t)){var e=this.recognizers,o=x(e,t);-1!==o&&(e.splice(o,1),this.touchAction.update())}return this},on:function(t,e){if(t!==i&&e!==i){var o=this.handlers;return p(E(t),function(t){o[t]=o[t]||[],o[t].push(e)}),this}},off:function(t,e){if(t!==i){var o=this.handlers;return p(E(t),function(t){e?o[t]&&o[t].splice(x(o[t],e),1):delete o[t]}),this}},emit:function(t,e){this.options.domEvents&&function(t,e){var n=o.createEvent("Event");n.initEvent(t,!0,!0),n.gesture=e,e.target.dispatchEvent(n)}(t,e);var n=this.handlers[t]&&this.handlers[t].slice();if(n&&n.length){e.type=t,e.preventDefault=function(){e.srcEvent.preventDefault()};for(var i=0;i<n.length;)n[i](e),i++}},destroy:function(){this.element&&Dt(this,!1),this.handlers={},this.session={},this.input.destroy(),this.element=null}},a(Ot,{INPUT_START:1,INPUT_MOVE:2,INPUT_END:4,INPUT_CANCEL:8,STATE_POSSIBLE:1,STATE_BEGAN:2,STATE_CHANGED:4,STATE_ENDED:8,STATE_RECOGNIZED:8,STATE_CANCELLED:16,STATE_FAILED:$t,DIRECTION_NONE:1,DIRECTION_LEFT:2,DIRECTION_RIGHT:4,DIRECTION_UP:8,DIRECTION_DOWN:16,DIRECTION_HORIZONTAL:6,DIRECTION_VERTICAL:B,DIRECTION_ALL:30,Manager:Bt,Input:L,TouchAction:Ct,TouchInput:lt,MouseInput:Z,PointerEventInput:ot,TouchMouseInput:ut,SingleTouchInput:it,Recognizer:Et,AttrRecognizer:Tt,Tap:Nt,Pan:zt,Swipe:jt,Pinch:Mt,Rotate:Pt,Press:It,on:w,off:k,each:p,merge:_,extend:f,assign:a,inherit:g,bindFn:v,prefixed:T}),(void 0!==t?t:"undefined"!=typeof self?self:{}).Hammer=Ot,"function"==typeof define&&define.amd?define(function(){return Ot}):void 0!==e&&e.exports?e.exports=Ot:t.Hammer=Ot}(window,document)});Vt(),Oe(),He(),Re();fx();ic();var _x=t=>{const e=t.center.x,o=t.target.getBoundingClientRect().left,n=t.target.clientWidth;return Math.max(Math.min(1,(e-o)/n),0)},gx=class extends Nt{constructor(...t){super(...t),this.disabled=!1,this.inactive=!1,this.step=1,this.min=0,this.max=100,this.controlled=!1}valueToPercentage(t){return(t-this.min)/(this.max-this.min)}percentageToValue(t){return(this.max-this.min)*t+this.min}firstUpdated(t){super.firstUpdated(t),this.setupListeners()}connectedCallback(){super.connectedCallback(),this.setupListeners()}disconnectedCallback(){super.disconnectedCallback(),this.destroyListeners()}setupListeners(){if(this.slider&&!this._mc){const t=(t=>{const e=window.getComputedStyle(t).getPropertyValue("--slider-threshold"),o=parseFloat(e);return isNaN(o)?10:o})(this.slider);let e;this._mc=new Hammer.Manager(this.slider,{touchAction:"pan-y"}),this._mc.add(new Hammer.Pan({threshold:t,direction:Hammer.DIRECTION_ALL,enable:!0})),this._mc.add(new Hammer.Tap({event:"singletap"})),this._mc.on("panstart",()=>{this.disabled||(this.controlled=!0,e=this.value)}),this._mc.on("pancancel",()=>{this.controlled=!1,this.value=e,this.dispatchEvent(new CustomEvent("current-change",{detail:{value:void 0}}))}),this._mc.on("panmove",t=>{if(this.disabled)return;const e=_x(t);this.value=this.percentageToValue(e),this.dispatchEvent(new CustomEvent("current-change",{detail:{value:Math.round(this.value/this.step)*this.step}}))}),this._mc.on("panend",t=>{if(this.controlled=!1,!this.disabled){const e=_x(t);this.value=Math.round(this.percentageToValue(e)/this.step)*this.step}this.dispatchEvent(new CustomEvent("current-change",{detail:{value:void 0}})),this.disabled||this.dispatchEvent(new CustomEvent("change",{detail:{value:this.value}}))}),this._mc.on("singletap",t=>{if(this.disabled)return;const e=_x(t);this.value=Math.round(this.percentageToValue(e)/this.step)*this.step,this.dispatchEvent(new CustomEvent("change",{detail:{value:this.value}}))})}}destroyListeners(){this._mc&&(this._mc.destroy(),this._mc=void 0)}render(){var t;return J`
      <div
        class=${he({container:!0,inactive:this.inactive||this.disabled,controlled:this.controlled})}
      >
        <div
          id="slider"
          class="slider"
          style=${fe({"--value":`${this.valueToPercentage(null!==(t=this.value)&&void 0!==t?t:0)}`})}
        >
          <div class="slider-track-background"></div>
          ${this.showActive?J`<div class="slider-track-active"></div>`:et}
          ${this.showIndicator?J`<div class="slider-track-indicator"></div>`:et}
        </div>
      </div>
    `}static get styles(){return l`
      :host {
        --main-color: rgba(var(--rgb-secondary-text-color), 1);
        --bg-gradient: none;
        --bg-color: rgba(var(--rgb-secondary-text-color), 0.2);
        --main-color-inactive: rgb(var(--rgb-disabled));
        --bg-color-inactive: rgba(var(--rgb-disabled), 0.2);
      }
      .container {
        display: flex;
        flex-direction: row;
        height: var(--control-height);
      }
      .slider {
        position: relative;
        height: 100%;
        width: 100%;
        border-radius: var(--control-border-radius);
        transform: translateZ(0);
        overflow: hidden;
        cursor: pointer;
      }
      .slider * {
        pointer-events: none;
      }
      .slider .slider-track-background {
        position: absolute;
        top: 0;
        left: 0;
        height: 100%;
        width: 100%;
        background-color: var(--bg-color);
        background-image: var(--gradient);
      }
      .slider .slider-track-active {
        position: absolute;
        top: 0;
        left: 0;
        height: 100%;
        width: 100%;
        transform: scale3d(var(--value, 0), 1, 1);
        transform-origin: left;
        background-color: var(--main-color);
        transition: transform 180ms ease-in-out;
      }
      .slider .slider-track-indicator {
        position: absolute;
        top: 0;
        bottom: 0;
        left: calc(var(--value, 0) * (100% - 10px));
        width: 10px;
        border-radius: 3px;
        background-color: white;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
        transition: left 180ms ease-in-out;
      }
      .slider .slider-track-indicator:after {
        display: block;
        content: "";
        background-color: var(--main-color);
        position: absolute;
        top: 0;
        left: 0;
        bottom: 0;
        right: 0;
        margin: auto;
        height: 20px;
        width: 2px;
        border-radius: 1px;
      }
      .inactive .slider .slider-track-background {
        background-color: var(--bg-color-inactive);
        background-image: none;
      }
      .inactive .slider .slider-track-indicator:after {
        background-color: var(--main-color-inactive);
      }
      .inactive .slider .slider-track-active {
        background-color: var(--main-color-inactive);
      }
      .controlled .slider .slider-track-active {
        transition: none;
      }
      .controlled .slider .slider-track-indicator {
        transition: none;
      }
    `}};function vx(t){return null!=t.attributes.current_position?Math.round(t.attributes.current_position):void 0}oc([Kt({type:Boolean})],gx.prototype,"disabled",void 0),oc([Kt({type:Boolean})],gx.prototype,"inactive",void 0),oc([Kt({type:Boolean,attribute:"show-active"})],gx.prototype,"showActive",void 0),oc([Kt({type:Boolean,attribute:"show-indicator"})],gx.prototype,"showIndicator",void 0),oc([Kt({attribute:!1,type:Number,reflect:!0})],gx.prototype,"value",void 0),oc([Kt({type:Number})],gx.prototype,"step",void 0),oc([Kt({type:Number})],gx.prototype,"min",void 0),oc([Kt({type:Number})],gx.prototype,"max",void 0),oc([ne()],gx.prototype,"controlled",void 0),oc([le("#slider")],gx.prototype,"slider",void 0),gx=oc([Bt("mushroom-slider")],gx),pi(),Vt(),Oe(),pi(),ic();var yx=class extends Nt{onChange(t){const e=t.detail.value;this.hass.callService("cover","set_cover_position",{entity_id:this.entity.entity_id,position:e})}onCurrentChange(t){const e=t.detail.value;this.dispatchEvent(new CustomEvent("current-change",{detail:{value:e}}))}render(){return J`
      <mushroom-slider
        .value=${vx(this.entity)}
        .disabled=${!qo(this.entity)}
        .showActive=${!0}
        @change=${this.onChange}
        @current-change=${this.onCurrentChange}
      ></mushroom-slider>
    `}static get styles(){return l`
      mushroom-slider {
        --main-color: var(--slider-color);
        --bg-color: var(--slider-bg-color);
      }
    `}};oc([Kt({attribute:!1})],yx.prototype,"hass",void 0),oc([Kt({attribute:!1})],yx.prototype,"entity",void 0),yx=oc([Bt("mushroom-cover-position-control")],yx),Vt(),Oe(),pi(),ic();var bx,wx=function(t=24,e=.2){const o=[];for(let n=0;n<t;n++){const i=n/t,a=i+n/t**2*(1-e)+e/t;0!==n&&o.push([i,"transparent"]),o.push([i,"var(--slider-bg-color)"]),o.push([a,"var(--slider-bg-color)"]),o.push([a,"transparent"])}return o}(),kx=class extends Nt{onChange(t){const e=t.detail.value;this.hass.callService("cover","set_cover_tilt_position",{entity_id:this.entity.entity_id,tilt_position:e})}onCurrentChange(t){const e=t.detail.value;this.dispatchEvent(new CustomEvent("current-change",{detail:{value:e}}))}render(){return J`
      <mushroom-slider
        .value=${t=this.entity,null!=t.attributes.current_tilt_position?Math.round(t.attributes.current_tilt_position):void 0}
        .disabled=${!qo(this.entity)}
        .showIndicator=${!0}
        @change=${this.onChange}
        @current-change=${this.onCurrentChange}
      ></mushroom-slider>
    `;var t}static get styles(){return l`
      mushroom-slider {
        --main-color: var(--slider-color);
        --bg-color: var(--slider-bg-color);
        --gradient: -webkit-linear-gradient(right, ${s(wx.map(([t,e])=>`${e} ${100*t}%`).join(", "))});
      }
    `}};oc([Kt({attribute:!1})],kx.prototype,"hass",void 0),oc([Kt({attribute:!1})],kx.prototype,"entity",void 0),kx=oc([Bt("mushroom-cover-tilt-position-control")],kx);var Cx,$x,Ex=kt(()=>{So(),D_(),Q_(),og(),ng(),bx=po(q_,po(G_,O_,A_),ko({icon_color:Co($o()),show_buttons_control:Co(vo()),show_position_control:Co(vo()),show_tilt_position_control:Co(vo())}))}),xx=/* @__PURE__ */$t({CoverCardEditor:()=>$x}),Ax=kt(()=>{Vt(),Oe(),So(),pi(),D_(),Q_(),p_(),tg(),eg(),Ex(),ic(),Cx=[{name:"entity",selector:{entity:{domain:dx}}},V_,{type:"grid",name:"",schema:[{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},{name:"icon_color",selector:{ui_color:{}}}]},...L_(),{type:"grid",name:"",schema:[{name:"show_position_control",selector:{boolean:{}}},{name:"show_tilt_position_control",selector:{boolean:{}}},{name:"show_buttons_control",selector:{boolean:{}}}]},...S_()],$x=class extends r_{constructor(...t){super(...t),this._translations=new U_(this,"card.cover")}setConfig(t){uo(t,bx),this._config=t}render(){return this.hass&&this._config?J`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${Cx}
        .computeLabel=${this._translations.computeLabel}
        .localizeValue=${this._translations.localizeValue}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `:et}_valueChanged(t){ge(this,"config-changed",{config:t.detail.value})}},oc([ne()],$x.prototype,"_config",void 0),$x=oc([Bt(ux)],$x)});Vt(),Oe(),He(),Re(),pi(),ec(),ac(),_c(),ou(),vc(),yc(),bc(),s_(),T_(),__(),px(),ic(),oe();var Sx={buttons_control:"mdi:gesture-tap-button",position_control:"mdi:gesture-swipe-horizontal",tilt_position_control:"mdi:rotate-right"};b_({type:cx,name:"Mushroom Cover Card",description:"Card for cover entity"});var Tx,zx,Mx=class extends g_{static async getConfigElement(){return await Promise.all([Promise.resolve().then(()=>(Ax(),xx)),Jl()]),document.createElement(ux)}static async getStubConfig(t){const e=Object.keys(t.states).filter(t=>dx.includes(t.split(".")[0]));return{type:`custom:${cx}`,entity:e[0]}}get hasControls(){return this._controls.length>0}get _nextControl(){var t;if(this._activeControl)return null!==(t=this._controls[this._controls.indexOf(this._activeControl)+1])&&void 0!==t?t:this._controls[0]}_onNextControlTap(t){t.stopPropagation(),this._activeControl=this._nextControl}getCardSize(){return 1}setConfig(t){super.setConfig(ee({tap_action:{action:"toggle"},hold_action:{action:"more-info"}},t)),this.updateActiveControl(),this.updatePosition()}get _controls(){if(!this._config||!this._stateObj)return[];const t=this._stateObj,e=[];var o;return this._config.show_buttons_control&&(be(o=t,1)||be(o,2)||be(o,8))&&e.push("buttons_control"),this._config.show_position_control&&function(t){return be(t,4)}(t)&&e.push("position_control"),this._config.show_tilt_position_control&&function(t){return be(t,128)}(t)&&e.push("tilt_position_control"),e}updateActiveControl(){const t=!!this._activeControl&&this._controls.includes(this._activeControl);this._activeControl=t?this._activeControl:this._controls[0]}updated(t){super.updated(t),this.hass&&t.has("hass")&&(this.updatePosition(),this.updateActiveControl())}updatePosition(){this.position=void 0;const t=this._stateObj;t&&(this.position=vx(t))}onCurrentPositionChange(t){null!=t.detail.value&&(this.position=t.detail.value)}_handleAction(t){jn(this,this.hass,this._config,t.detail.action)}render(){if(!this.hass||!this._config||!this._config.entity)return et;const t=this._stateObj;if(!t)return this.renderNotFound(this._config);const e=y_(this.hass,t,this._config.name),o=this._config.icon,n=wc(this._config),i=f_(t,n.icon_type);let a=this.hass.formatEntityState(t);if(this.position){a+=` ⸱ ${this.hass.formatEntityAttributeValue(t,"current_position",this.position)}`}const r=Mo(this.hass);return J`
      <ha-card
        class=${he({"fill-container":n.fill_container})}
      >
        <mushroom-card .appearance=${n} ?rtl=${r}>
          <mushroom-state-item
            ?rtl=${r}
            .appearance=${n}
            @action=${this._handleAction}
            .actionHandler=${Pn({hasHold:qn(this._config.hold_action),hasDoubleClick:qn(this._config.double_tap_action)})}
          >
            ${i?this.renderPicture(i):this.renderIcon(t,o)}
            ${this.renderBadge(t)}
            ${this.renderStateInfo(t,n,e,a)};
          </mushroom-state-item>
          ${this._controls.length>0?J`
                <div class="actions" ?rtl=${r}>
                  ${this.renderActiveControl(t,n.layout)}
                  ${this.renderNextControlButton()}
                </div>
              `:et}
        </mushroom-card>
      </ha-card>
    `}_computeColor(t){var e;const o=null===(e=this._config)||void 0===e?void 0:e.icon_color,n="open"===t.state||"opening"===t.state;return o&&n?n_(o):function(t){const e=t.state;return"open"===e||"opening"===e?"var(--rgb-state-cover-open)":"closed"===e||"closing"===e?"var(--rgb-state-cover-closed)":"var(--rgb-disabled)"}(t)}renderIcon(t,e){const o={},n=qo(t),i=this._computeColor(t);return o["--icon-color"]=`rgb(${i})`,o["--shape-color"]=`rgba(${i}, 0.2)`,J`
      <mushroom-shape-icon
        slot="icon"
        .disabled=${!n}
        style=${fe(o)}
      >
        <ha-state-icon
          .hass=${this.hass}
          .stateObj=${t}
          .icon=${e}
        ></ha-state-icon
      ></mushroom-shape-icon>
    `}renderNextControlButton(){return this._nextControl&&this._nextControl!=this._activeControl?J`
      <mushroom-button @click=${this._onNextControlTap}>
        <ha-icon .icon=${Sx[this._nextControl]}></ha-icon>
      </mushroom-button>
    `:et}renderActiveControl(t,e){switch(this._activeControl){case"buttons_control":return J`
          <mushroom-cover-buttons-control
            .hass=${this.hass}
            .entity=${t}
            .fill=${"horizontal"!==e}
          ></mushroom-cover-buttons-control>
        `;case"position_control":{const e=this._computeColor(t),o={};return o["--slider-color"]=`rgb(${e})`,o["--slider-bg-color"]=`rgba(${e}, 0.2)`,J`
          <mushroom-cover-position-control
            .hass=${this.hass}
            .entity=${t}
            @current-change=${this.onCurrentPositionChange}
            style=${fe(o)}
          ></mushroom-cover-position-control>
        `}case"tilt_position_control":{const e=this._computeColor(t),o={};return o["--slider-color"]=`rgb(${e})`,o["--slider-bg-color"]=`rgba(${e}, 0.2)`,J`
          <mushroom-cover-tilt-position-control
            .hass=${this.hass}
            .entity=${t}
            style=${fe(o)}
          ></mushroom-cover-tilt-position-control>
        `}default:return et}}static get styles(){return[super.styles,v_,l`
        mushroom-state-item {
          cursor: pointer;
        }
        mushroom-shape-icon {
          --icon-color: rgb(var(--rgb-state-cover));
          --shape-color: rgba(var(--rgb-state-cover), 0.2);
        }
        mushroom-cover-buttons-control,
        mushroom-cover-position-control {
          flex: 1;
        }
        mushroom-cover-tilt-position-control {
          flex: 1;
        }
      `]}};oc([ne()],Mx.prototype,"_activeControl",void 0),oc([ne()],Mx.prototype,"position",void 0),Mx=oc([Bt(cx)],Mx);var Ix,Px=kt(()=>{z_(),zx=`${Tx=`${w_}-empty-card`}-editor`}),jx=/* @__PURE__ */$t({EntityCardEditor:()=>Ix}),Nx=kt(()=>{Vt(),Oe(),ec(),p_(),Px(),ic(),Ix=class extends r_{constructor(...t){super(...t),this._translations=new Ds(this)}setConfig(){}render(){const t=this._translations.localize;return J`
      <p>${t("editor.card.empty.no_config_options")}</p>
    `}},oc([ne()],Ix.prototype,"_config",void 0),Ix=oc([Bt(zx)],Ix)});Vt(),Oe(),ec(),p_(),T_(),Px(),ic(),b_({type:Tx,name:"Mushroom Empty Card",description:"The empty card allows you to add a placeholder between your cards."});var Ox,Bx,Dx=class extends r_{constructor(...t){super(...t),this.preview=!1}static async getConfigElement(){return await Promise.all([Promise.resolve().then(()=>(Nx(),jx)),Jl()]),document.createElement(zx)}getCardSize(){return 1}getGridOptions(){return{rows:1,columns:6}}setConfig(){}render(){return this.preview?J`
      <ha-card>
        <ha-icon icon="mdi:dots-horizontal"></ha-icon>
      </ha-card>
    `:et}static get styles(){return[super.styles,l`
        :host {
          display: block;
          height: 100%;
        }

        ha-card {
          background: none;
          height: 100%;
          min-height: 56px;
          display: flex;
          justify-content: center;
          align-items: center;
          --mdc-icon-size: 40px;
          --icon-primary-color: var(--divider-color, rgba(0, 0, 0, 0.12));
        }
      `]}};oc([Kt({type:Boolean})],Dx.prototype,"preview",void 0),Dx=oc([Bt(Tx)],Dx);var Hx,Lx,Rx,Ux=kt(()=>{z_(),Bx=`${Ox=`${w_}-entity-card`}-editor`}),Vx=kt(()=>{So(),D_(),Q_(),og(),ng(),Hx=po(q_,po(G_,O_,A_),ko({icon_color:Co($o())}))}),Fx=/* @__PURE__ */$t({EntityCardEditor:()=>Rx}),Kx=kt(()=>{Vt(),Oe(),So(),pi(),D_(),Q_(),p_(),tg(),eg(),Ux(),Vx(),ic(),Lx=[{name:"entity",selector:{entity:{}}},V_,{type:"grid",name:"",schema:[{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},{name:"icon_color",selector:{ui_color:{}}}]},...L_(),...S_()],Rx=class extends r_{constructor(...t){super(...t),this._translations=new U_(this)}setConfig(t){uo(t,Hx),this._config=t}render(){return this.hass&&this._config?J`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${Lx}
        .computeLabel=${this._translations.computeLabel}
        .localizeValue=${this._translations.localizeValue}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `:et}_valueChanged(t){ge(this,"config-changed",{config:t.detail.value})}},oc([ne()],Rx.prototype,"_config",void 0),Rx=oc([Bt(Bx)],Rx)});Vt(),Oe(),He(),Re(),pi(),ec(),ac(),_c(),ou(),vc(),yc(),bc(),s_(),T_(),__(),Ux(),ic(),b_({type:Ox,name:"Mushroom Entity Card",description:"Card for all entities"});var Gx,qx,Yx,Wx=class extends g_{static async getConfigElement(){return await Promise.all([Promise.resolve().then(()=>(Kx(),Fx)),Jl()]),document.createElement(Bx)}static async getStubConfig(t){const e=Object.keys(t.states);return{type:`custom:${Ox}`,entity:e[0]}}_handleAction(t){jn(this,this.hass,this._config,t.detail.action)}render(){if(!this._config||!this.hass||!this._config.entity)return et;const t=this._stateObj;if(!t)return this.renderNotFound(this._config);const e=y_(this.hass,t,this._config.name),o=this._config.icon,n=wc(this._config),i=f_(t,n.icon_type),a=Mo(this.hass);return J`
      <ha-card
        class=${he({"fill-container":n.fill_container})}
      >
        <mushroom-card .appearance=${n} ?rtl=${a}>
          <mushroom-state-item
            ?rtl=${a}
            .appearance=${n}
            @action=${this._handleAction}
            .actionHandler=${Pn({hasHold:qn(this._config.hold_action),hasDoubleClick:qn(this._config.double_tap_action)})}
          >
            ${i?this.renderPicture(i):this.renderIcon(t,o)}
            ${this.renderBadge(t)}
            ${this.renderStateInfo(t,n,e)};
          </mushroom-state-item>
        </mushroom-card>
      </ha-card>
    `}renderIcon(t,e){var o;const n=Go(t),i={},a=null===(o=this._config)||void 0===o?void 0:o.icon_color;if(a){const t=n_(a);i["--icon-color"]=`rgb(${t})`,i["--shape-color"]=`rgba(${t}, 0.2)`}return J`
      <mushroom-shape-icon
        slot="icon"
        .disabled=${!n}
        style=${fe(i)}
      >
        <ha-state-icon
          .hass=${this.hass}
          .stateObj=${t}
          .icon=${e}
        ></ha-state-icon>
      </mushroom-shape-icon>
    `}static get styles(){return[super.styles,v_,l`
        mushroom-state-item {
          cursor: pointer;
        }
        mushroom-shape-icon {
          --icon-color: rgb(var(--rgb-state-entity));
          --shape-color: rgba(var(--rgb-state-entity), 0.2);
        }
      `]}};Wx=oc([Bt(Ox)],Wx);var Xx=kt(()=>{z_(),qx=`${Gx=`${w_}-fan-card`}-editor`,Yx=["fan"]});function Zx(t){return null!=t.attributes.percentage?Math.round(t.attributes.percentage):void 0}function Jx(t){return null!=t.attributes.oscillating&&Boolean(t.attributes.oscillating)}Xx(),pi(),Vt(),Oe(),He(),pi(),ic();var Qx=class extends Nt{_onTap(t){t.stopPropagation();const e=Jx(this.entity);this.hass.callService("fan","oscillate",{entity_id:this.entity.entity_id,oscillating:!e})}render(){const t=Jx(this.entity),e=Go(this.entity);return J`
      <mushroom-button
        class=${he({active:t})}
        @click=${this._onTap}
        .disabled=${!e}
      >
        <ha-icon
          .icon=${t?"mdi:arrow-oscillating":"mdi:arrow-oscillating-off"}
        ></ha-icon>
      </mushroom-button>
    `}static get styles(){return l`
      :host {
        display: flex;
        --control-color: rgb(var(--rgb-state-fan));
        --control-bg-color: rgba(var(--rgb-state-fan), 0.2);
      }
      mushroom-button.active {
        --icon-color: var(--control-color);
        --bg-color: var(--control-bg-color);
      }
    `}};oc([Kt({attribute:!1})],Qx.prototype,"hass",void 0),oc([Kt({attribute:!1})],Qx.prototype,"entity",void 0),Qx=oc([Bt("mushroom-fan-oscillate-control")],Qx),Vt(),Oe(),pi(),ic();var tA=class extends Nt{_onTap(t){t.stopPropagation();const e="forward"===this.entity.attributes.direction?"reverse":"forward";this.hass.callService("fan","set_direction",{entity_id:this.entity.entity_id,direction:e})}render(){const t=this.entity.attributes.direction,e=Go(this.entity);return J`
      <mushroom-button @click=${this._onTap} .disabled=${!e}>
        <ha-icon
          .icon=${"reverse"===t?"mdi:rotate-left":"mdi:rotate-right"}
        ></ha-icon>
      </mushroom-button>
    `}static get styles(){return l`
      :host {
        display: flex;
      }
    `}};oc([Kt({attribute:!1})],tA.prototype,"hass",void 0),oc([Kt({attribute:!1})],tA.prototype,"entity",void 0),tA=oc([Bt("mushroom-fan-direction-control")],tA),Vt(),Oe(),pi(),ic();var eA,oA=class extends Nt{onChange(t){const e=t.detail.value;this.hass.callService("fan","set_percentage",{entity_id:this.entity.entity_id,percentage:e})}onCurrentChange(t){const e=t.detail.value;this.dispatchEvent(new CustomEvent("current-change",{detail:{value:e}}))}render(){return J`
      <mushroom-slider
        .value=${Zx(this.entity)}
        .disabled=${!qo(this.entity)}
        .inactive=${!Go(this.entity)}
        .showActive=${!0}
        @change=${this.onChange}
        @current-change=${this.onCurrentChange}
        step=${t=this.entity,t.attributes.percentage_step?t.attributes.percentage_step:1}
      ></mushroom-slider>
    `;var t}static get styles(){return l`
      :host {
        --slider-color: rgb(var(--rgb-state-fan));
        --slider-bg-color: rgba(var(--rgb-state-fan), 0.2);
      }
      mushroom-slider {
        --main-color: var(--slider-color);
        --bg-color: var(--slider-bg-color);
      }
    `}};oc([Kt({attribute:!1})],oA.prototype,"hass",void 0),oc([Kt({attribute:!1})],oA.prototype,"entity",void 0),oA=oc([Bt("mushroom-fan-percentage-control")],oA);var nA,iA,aA=kt(()=>{So(),D_(),Q_(),og(),ng(),eA=po(q_,po(G_,O_,A_),ko({icon_color:Co($o()),icon_animation:Co(vo()),show_percentage_control:Co(vo()),show_oscillate_control:Co(vo()),show_direction_control:Co(vo()),collapsible_controls:Co(vo())}))}),rA=/* @__PURE__ */$t({FanCardEditor:()=>iA}),sA=kt(()=>{Vt(),Oe(),So(),pi(),D_(),Q_(),p_(),tg(),eg(),aA(),ic(),nA=[{name:"entity",selector:{entity:{domain:Yx}}},V_,{type:"grid",name:"",schema:[{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},{name:"icon_color",selector:{ui_color:{}}},{name:"icon_animation",selector:{boolean:{}}}]},...L_(),{type:"grid",name:"",schema:[{name:"show_percentage_control",selector:{boolean:{}}},{name:"show_oscillate_control",selector:{boolean:{}}},{name:"show_direction_control",selector:{boolean:{}}},{name:"collapsible_controls",selector:{boolean:{}}}]},...S_()],iA=class extends r_{constructor(...t){super(...t),this._translations=new U_(this,"card.fan")}setConfig(t){uo(t,eA),this._config=t}render(){return this.hass&&this._config?J`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${nA}
        .computeLabel=${this._translations.computeLabel}
        .localizeValue=${this._translations.localizeValue}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `:et}_valueChanged(t){ge(this,"config-changed",{config:t.detail.value})}},oc([ne()],iA.prototype,"_config",void 0),iA=oc([Bt(qx)],iA)});Vt(),Oe(),He(),Re(),pi(),ec(),ac(),_c(),ou(),vc(),yc(),bc(),s_(),T_(),__(),Xx(),ic(),oe(),b_({type:Gx,name:"Mushroom Fan Card",description:"Card for fan entity"});var lA,cA,uA,dA=class extends g_{static async getConfigElement(){return await Promise.all([Promise.resolve().then(()=>(sA(),rA)),Jl()]),document.createElement(qx)}static async getStubConfig(t){const e=Object.keys(t.states).filter(t=>Yx.includes(t.split(".")[0]));return{type:`custom:${Gx}`,entity:e[0]}}get hasControls(){var t,e,o;return Boolean(null===(t=this._config)||void 0===t?void 0:t.show_percentage_control)||Boolean(null===(e=this._config)||void 0===e?void 0:e.show_oscillate_control)||Boolean(null===(o=this._config)||void 0===o?void 0:o.show_direction_control)}setConfig(t){super.setConfig(ee({tap_action:{action:"toggle"},hold_action:{action:"more-info"}},t)),this.updatePercentage()}updated(t){super.updated(t),this.hass&&t.has("hass")&&this.updatePercentage()}updatePercentage(){this.percentage=void 0;const t=this._stateObj;this._config&&this.hass&&t&&(this.percentage=Zx(t))}onCurrentPercentageChange(t){null!=t.detail.value&&(this.percentage=Math.round(t.detail.value))}_handleAction(t){jn(this,this.hass,this._config,t.detail.action)}render(){if(!this._config||!this.hass||!this._config.entity)return et;const t=this._stateObj;if(!t)return this.renderNotFound(this._config);const e=y_(this.hass,t,this._config.name),o=this._config.icon,n=wc(this._config),i=f_(t,n.icon_type);let a=this.hass.formatEntityState(t);null!=this.percentage&&"on"===t.state&&(a=this.hass.formatEntityAttributeValue(t,"percentage",this.percentage));const r=Mo(this.hass),s=this._config.show_percentage_control&&function(t){return be(t,1)}(t),l=this._config.show_oscillate_control&&function(t){return be(t,2)}(t),c=this._config.show_direction_control&&function(t){return be(t,4)}(t),u=(!this._config.collapsible_controls||Go(t))&&(s||l||c),d={},h={},p=this._config.icon_color;if(p){const t=n_(p);d["--slider-color"]=`rgb(${t})`,d["--slider-bg-color"]=`rgba(${t}, 0.2)`,h["--control-color"]=`rgb(${t})`,h["--control-bg-color"]=`rgba(${t}, 0.2)`}return J`
      <ha-card
        class=${he({"fill-container":n.fill_container})}
      >
        <mushroom-card .appearance=${n} ?rtl=${r}>
          <mushroom-state-item
            ?rtl=${r}
            .appearance=${n}
            @action=${this._handleAction}
            .actionHandler=${Pn({hasHold:qn(this._config.hold_action),hasDoubleClick:qn(this._config.double_tap_action)})}
          >
            ${i?this.renderPicture(i):this.renderIcon(t,o)}
            ${this.renderBadge(t)}
            ${this.renderStateInfo(t,n,e,a)};
          </mushroom-state-item>
          ${u?J`
                <div class="actions" ?rtl=${r}>
                  ${s?J`
                        <mushroom-fan-percentage-control
                          .hass=${this.hass}
                          .entity=${t}
                          style=${fe(d)}
                          @current-change=${this.onCurrentPercentageChange}
                        ></mushroom-fan-percentage-control>
                      `:et}
                  ${l?J`
                        <mushroom-fan-oscillate-control
                          .hass=${this.hass}
                          .entity=${t}
                          style=${fe(h)}
                        ></mushroom-fan-oscillate-control>
                      `:et}
                  ${c?J`
                        <mushroom-fan-direction-control
                          .hass=${this.hass}
                          .entity=${t}
                        ></mushroom-fan-direction-control>
                      `:et}
                </div>
              `:et}
        </mushroom-card>
      </ha-card>
    `}renderIcon(t,e){var o,n;let i={};const a=Zx(t),r=Go(t);r&&(i["--animation-duration"]=a?1/(1.5*(a/100)**.5)+"s":"1s");const s=null===(o=this._config)||void 0===o?void 0:o.icon_color;if(s){const t=n_(s);i["--icon-color"]=`rgb(${t})`,i["--shape-color"]=`rgba(${t}, 0.2)`}return J`
      <mushroom-shape-icon
        slot="icon"
        class=${he({spin:r&&Boolean(null===(n=this._config)||void 0===n?void 0:n.icon_animation)})}
        style=${fe(i)}
        .disabled=${!r}
      >
        <ha-state-icon
          .hass=${this.hass}
          .stateObj=${t}
          .icon=${e}
        ></ha-state-icon>
      </mushroom-shape-icon>
    `}static get styles(){return[super.styles,v_,l`
        mushroom-state-item {
          cursor: pointer;
        }
        mushroom-shape-icon {
          --icon-color: rgb(var(--rgb-state-fan));
          --shape-color: rgba(var(--rgb-state-fan), 0.2);
        }
        ha-state-icon {
          animation: none;
          transform: translateZ(0);
        }
        .spin ha-state-icon {
          animation: var(--animation-duration) infinite linear spin;
        }
        mushroom-fan-percentage-control {
          flex: 1;
        }
      `]}};oc([ne()],dA.prototype,"percentage",void 0),dA=oc([Bt(Gx)],dA);var hA=kt(()=>{z_(),cA=`${lA=`${w_}-humidifier-card`}-editor`,uA=["humidifier"]});hA(),Vt(),Oe(),pi(),ic();var pA,mA=class extends Nt{onChange(t){const e=t.detail.value;this.hass.callService("humidifier","set_humidity",{entity_id:this.entity.entity_id,humidity:e})}onCurrentChange(t){const e=t.detail.value;this.dispatchEvent(new CustomEvent("current-change",{detail:{value:e}}))}render(){const t=this.entity.attributes.max_humidity||100,e=this.entity.attributes.min_humidity||0;return J`<mushroom-slider
      .value=${this.entity.attributes.humidity}
      .disabled=${!qo(this.entity)}
      .inactive=${!Go(this.entity)}
      .showActive=${!0}
      .min=${e}
      .max=${t}
      @change=${this.onChange}
      @current-change=${this.onCurrentChange}
    />`}static get styles(){return l`
      :host {
        --slider-color: rgb(var(--rgb-state-humidifier));
        --slider-bg-color: rgba(var(--rgb-state-humidifier), 0.2);
      }
      mushroom-slider {
        --main-color: var(--slider-color);
        --bg-color: var(--slider-bg-color);
      }
    `}};oc([Kt({attribute:!1})],mA.prototype,"hass",void 0),oc([Kt({attribute:!1})],mA.prototype,"entity",void 0),oc([Kt({attribute:!1})],mA.prototype,"color",void 0),mA=oc([Bt("mushroom-humidifier-humidity-control")],mA);var fA,_A,gA=kt(()=>{So(),D_(),Q_(),og(),ng(),pA=po(q_,po(G_,O_,A_),ko({icon_color:Co($o()),show_target_humidity_control:Co(vo()),collapsible_controls:Co(vo())}))}),vA=/* @__PURE__ */$t({HumidifierCardEditor:()=>_A}),yA=kt(()=>{Vt(),Oe(),So(),pi(),D_(),Q_(),p_(),tg(),eg(),gA(),ic(),fA=[{name:"entity",selector:{entity:{domain:uA}}},V_,{type:"grid",name:"",schema:[{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},{name:"icon_color",selector:{ui_color:{}}}]},...L_(),{type:"grid",name:"",schema:[{name:"show_target_humidity_control",selector:{boolean:{}}},{name:"collapsible_controls",selector:{boolean:{}}}]},...S_()],_A=class extends r_{constructor(...t){super(...t),this._translations=new U_(this,"card.humidifier")}setConfig(t){uo(t,pA),this._config=t}render(){return this.hass&&this._config?J`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${fA}
        .computeLabel=${this._translations.computeLabel}
        .localizeValue=${this._translations.localizeValue}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `:et}_valueChanged(t){ge(this,"config-changed",{config:t.detail.value})}},oc([ne()],_A.prototype,"_config",void 0),_A=oc([Bt(cA)],_A)});Vt(),Oe(),He(),Re(),pi(),ec(),ac(),_c(),ou(),vc(),yc(),bc(),s_(),T_(),__(),hA(),ic(),oe(),b_({type:lA,name:"Mushroom Humidifier Card",description:"Card for humidifier entity"});var bA,wA,kA=class extends g_{static async getConfigElement(){return await Promise.all([Promise.resolve().then(()=>(yA(),vA)),Jl()]),document.createElement(cA)}static async getStubConfig(t){const e=Object.keys(t.states).filter(t=>uA.includes(t.split(".")[0]));return{type:`custom:${lA}`,entity:e[0]}}get hasControls(){var t;return Boolean(null===(t=this._config)||void 0===t?void 0:t.show_target_humidity_control)}setConfig(t){super.setConfig(ee({tap_action:{action:"toggle"},hold_action:{action:"more-info"}},t))}_handleAction(t){jn(this,this.hass,this._config,t.detail.action)}render(){if(!this._config||!this.hass||!this._config.entity)return et;const t=this._stateObj;if(!t)return this.renderNotFound(this._config);const e=y_(this.hass,t,this._config.name),o=this._config.icon,n=wc(this._config),i=f_(t,n.icon_type);let a=this.hass.formatEntityState(t);if(null!==t.attributes.current_humidity){a+=` ⸱ ${this.hass.formatEntityAttributeValue(t,"current_humidity")}`}const r=Mo(this.hass),s={},l=this._config.icon_color;if(l){const t=n_(l);s["--slider-color"]=`rgb(${t})`,s["--slider-bg-color"]=`rgba(${t}, 0.2)`}const c=(!this._config.collapsible_controls||Go(t))&&this._config.show_target_humidity_control;return J`
      <ha-card
        class=${he({"fill-container":n.fill_container})}
      >
        <mushroom-card .appearance=${n} ?rtl=${r}>
          <mushroom-state-item
            ?rtl=${r}
            .appearance=${n}
            @action=${this._handleAction}
            .actionHandler=${Pn({hasHold:qn(this._config.hold_action),hasDoubleClick:qn(this._config.double_tap_action)})}
          >
            ${i?this.renderPicture(i):this.renderIcon(t,o)}
            ${this.renderBadge(t)}
            ${this.renderStateInfo(t,n,e,a)};
          </mushroom-state-item>
          ${c?J`
                <div class="actions" ?rtl=${r}>
                  <mushroom-humidifier-humidity-control
                    .hass=${this.hass}
                    .entity=${t}
                    style=${fe(s)}
                  ></mushroom-humidifier-humidity-control>
                </div>
              `:et}
        </mushroom-card>
      </ha-card>
    `}renderIcon(t,e){var o;const n={},i=null===(o=this._config)||void 0===o?void 0:o.icon_color;if(i){const t=n_(i);n["--icon-color"]=`rgb(${t})`,n["--shape-color"]=`rgba(${t}, 0.2)`}return J`
      <mushroom-shape-icon
        slot="icon"
        .disabled=${!Go(t)}
        style=${fe(n)}
      >
        <ha-state-icon
          .hass=${this.hass}
          .stateObj=${t}
          .icon=${e}
        ></ha-state-icon
      ></mushroom-shape-icon>
    `}renderBadge(t){return qo(t)?this.renderActionBadge(t):super.renderBadge(t)}renderActionBadge(t){const e=t.attributes.action;return e&&"off"!=e?J`
      <mushroom-badge-icon
        slot="badge"
        .icon=${"idle"===e?"mdi:clock-outline":"mdi:water-percent"}
        style=${fe({"--main-color":`rgb(${"idle"===e?"var(--rgb-disabled)":"var(--rgb-state-humidifier)"})`})}
      ></mushroom-badge-icon>
    `:et}static get styles(){return[super.styles,v_,l`
        mushroom-state-item {
          cursor: pointer;
        }
        mushroom-shape-icon {
          --icon-color: rgb(var(--rgb-state-humidifier));
          --shape-color: rgba(var(--rgb-state-humidifier), 0.2);
        }
        mushroom-humidifier-humidity-control {
          flex: 1;
        }
      `]}};kA=oc([Bt(lA)],kA);var CA,$A,EA,xA=kt(()=>{z_(),wA=`${bA=`${w_}-legacy-template-card`}-editor`}),AA=kt(()=>{So(),D_(),Q_(),ng(),CA=po(q_,po(O_,A_),ko({entity:Co($o()),icon:Co($o()),icon_color:Co($o()),primary:Co($o()),secondary:Co($o()),badge_icon:Co($o()),badge_color:Co($o()),picture:Co($o()),multiline_secondary:Co(vo()),entity_id:Co(xo([$o(),go($o())]))}))}),SA=/* @__PURE__ */$t({TemplateCardEditor:()=>EA}),TA=kt(()=>{Vt(),Oe(),So(),pi(),D_(),p_(),tg(),H_(),xA(),AA(),ic(),$A=[{name:"entity",selector:{entity:{}}},{name:"icon",selector:{template:{}}},{name:"icon_color",selector:{template:{}}},{name:"primary",selector:{template:{}}},{name:"secondary",selector:{template:{}}},{name:"badge_icon",selector:{template:{}}},{name:"badge_color",selector:{template:{}}},{name:"picture",selector:{template:{}}},{type:"grid",name:"",schema:[{name:"layout",selector:{select:{options:j_,mode:"dropdown",translation_key:"layout"}}},{name:"fill_container",selector:{boolean:{}}},{name:"multiline_secondary",selector:{boolean:{}}}]},...S_()],EA=class extends r_{constructor(...t){super(...t),this._translations=new U_(this,"card.legacy-template")}setConfig(t){uo(t,CA),this._config=t}get _computeHelper(){const{computeHelper:t}=this._translations;return e=>"entity"===e.name?t(e):void 0}render(){return this.hass&&this._config?J`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${$A}
        .computeLabel=${this._translations.computeLabel}
        .computeHelper=${this._computeHelper}
        .localizeValue=${this._translations.localizeValue}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `:et}_valueChanged(t){ge(this,"config-changed",{config:t.detail.value})}},oc([ne()],EA.prototype,"_config",void 0),EA=oc([Bt(wA)],EA)});Vt(),Oe(),He(),Re(),pi(),ec(),vc(),yc(),bc(),p_(),fv(),s_(),_v(),Ag(),xA(),ic(),oe();var zA=new Xg(1e3),MA=["icon","icon_color","badge_color","badge_icon","primary","secondary","picture"],IA=class extends r_{constructor(...t){super(...t),this._unsubRenderTemplates=/* @__PURE__ */new Map}static async getConfigElement(){return await Promise.all([Promise.resolve().then(()=>(TA(),SA)),Jl()]),document.createElement(wA)}static async getStubConfig(t){return{type:`custom:${bA}`,primary:"Hello, {{user}}",secondary:"How are you?",icon:"mdi:home"}}getCardSize(){let t=1;return this._config?("vertical"===wc(this._config).layout&&(t+=1),t):t}getLayoutOptions(){var t;const e={grid_columns:2,grid_rows:1};if(!this._config)return e;const o=wc(this._config);return"vertical"===o.layout&&(e.grid_rows+=1),"horizontal"===o.layout&&(e.grid_columns=4),(null===(t=this._config)||void 0===t?void 0:t.multiline_secondary)&&(e.grid_rows=void 0),e}getGridOptions(){var t;const e={columns:6,rows:1};if(!this._config)return e;const o=wc(this._config);return"vertical"===o.layout&&(e.rows+=1),"horizontal"===o.layout&&(e.columns=12),(null===(t=this._config)||void 0===t?void 0:t.multiline_secondary)&&(e.rows=void 0),e}setConfig(t){MA.forEach(e=>{var o,n;(null===(o=this._config)||void 0===o?void 0:o[e])===t[e]&&(null===(n=this._config)||void 0===n?void 0:n.entity)==t.entity||this._tryDisconnectKey(e)}),this._config=ee({tap_action:{action:"toggle"},hold_action:{action:"more-info"}},t)}connectedCallback(){super.connectedCallback(),this._tryConnect()}disconnectedCallback(){if(super.disconnectedCallback(),this._tryDisconnect(),this._config&&this._templateResults){const t=this._computeCacheKey();zA.set(t,this._templateResults)}}_computeCacheKey(){return(0,yv.default)(this._config)}willUpdate(t){if(super.willUpdate(t),this._config&&!this._templateResults){const t=this._computeCacheKey();zA.has(t)?this._templateResults=zA.get(t):this._templateResults={}}}_handleAction(t){jn(this,this.hass,this._config,t.detail.action)}isTemplate(t){var e;const o=null===(e=this._config)||void 0===e?void 0:e[t];return"string"==typeof o&&o.includes("{")}getValue(t){var e,o;return this.isTemplate(t)?null===(e=this._templateResults)||void 0===e||null===(e=e[t])||void 0===e||null===(e=e.result)||void 0===e?void 0:e.toString():null===(o=this._config)||void 0===o?void 0:o[t]}render(){if(!this._config||!this.hass)return et;const t=this.getValue("icon"),e=this.getValue("icon_color"),o=this.getValue("badge_icon"),n=this.getValue("badge_color"),i=this.getValue("primary"),a=this.getValue("secondary"),r=this.getValue("picture"),s=this._config.multiline_secondary,l=Mo(this.hass),c=wc({fill_container:this._config.fill_container,layout:this._config.layout,icon_type:Boolean(r)?"entity-picture":Boolean(t)?"icon":"none",primary_info:Boolean(i)?"name":"none",secondary_info:Boolean(a)?"state":"none"}),u=Jg(t);return J`
      <ha-card
        class=${he({"fill-container":c.fill_container})}
      >
        <mushroom-card .appearance=${c} ?rtl=${l}>
          <mushroom-state-item
            ?rtl=${l}
            .appearance=${c}
            @action=${this._handleAction}
            .actionHandler=${Pn({hasHold:qn(this._config.hold_action),hasDoubleClick:qn(this._config.double_tap_action)})}
          >
            ${r?this.renderPicture(r):u?J`<div slot="icon">${u}</div>`:t?this.renderIcon(t,e):et}
            ${(t||r)&&o?this.renderBadgeIcon(o,n):void 0}
            <mushroom-state-info
              slot="info"
              .primary=${i}
              .secondary=${a}
              .multiline_secondary=${s}
            ></mushroom-state-info>
          </mushroom-state-item>
        </mushroom-card>
      </ha-card>
    `}renderPicture(t){return J`
      <mushroom-shape-avatar
        slot="icon"
        .picture_url=${this.hass.hassUrl(t)}
      ></mushroom-shape-avatar>
    `}renderIcon(t,e){const o={};if(e){const t=n_(e);o["--icon-color"]=`rgb(${t})`,o["--shape-color"]=`rgba(${t}, 0.2)`}return J`
      <mushroom-shape-icon style=${fe(o)} slot="icon">
        <ha-state-icon .hass=${this.hass} .icon=${t}></ha-state-icon>
      </mushroom-shape-icon>
    `}renderBadgeIcon(t,e){const o={};return e&&(o["--main-color"]=`rgba(${n_(e)})`),J`
      <mushroom-badge-icon
        slot="badge"
        .icon=${t}
        style=${fe(o)}
      ></mushroom-badge-icon>
    `}updated(t){super.updated(t),this._config&&this.hass&&this._tryConnect()}async _tryConnect(){var t=this;MA.forEach(e=>{t._tryConnectKey(e)})}async _tryConnectKey(t){var e=this;if(void 0===e._unsubRenderTemplates.get(t)&&e.hass&&e._config&&e.isTemplate(t))try{var o;const n=Sn(e.hass.connection,o=>{e._templateResults=ee(ee({},e._templateResults),{},{[t]:o})},{template:null!==(o=e._config[t])&&void 0!==o?o:"",entity_ids:e._config.entity_id,variables:{config:e._config,user:e.hass.user.name,entity:e._config.entity},strict:!0});e._unsubRenderTemplates.set(t,n),await n}catch(i){var n;const o={result:null!==(n=e._config[t])&&void 0!==n?n:"",listeners:{all:!1,domains:[],entities:[],time:!1}};e._templateResults=ee(ee({},e._templateResults),{},{[t]:o}),e._unsubRenderTemplates.delete(t)}}async _tryDisconnect(){var t=this;MA.forEach(e=>{t._tryDisconnectKey(e)})}async _tryDisconnectKey(t){const e=this._unsubRenderTemplates.get(t);if(e){this._unsubRenderTemplates.delete(t);try{await(await e)()}catch(o){if("not_found"!==o.code&&"template_error"!==o.code)throw o}}}static get styles(){return[super.styles,v_,l`
        mushroom-state-item {
          cursor: pointer;
        }
        mushroom-shape-icon {
          --icon-color: rgb(var(--rgb-disabled));
          --shape-color: rgba(var(--rgb-disabled), 0.2);
        }
        svg {
          width: var(--icon-size);
          height: var(--icon-size);
          display: flex;
        }
        ${kg}
      `]}};oc([ne()],IA.prototype,"_config",void 0),oc([ne()],IA.prototype,"_templateResults",void 0),oc([ne()],IA.prototype,"_unsubRenderTemplates",void 0),oc([Kt({reflect:!0,type:String})],IA.prototype,"layout",void 0),IA=oc([Bt(bA)],IA),Vt(),Oe(),pi(),ic();var PA=class extends Nt{onChange(t){const e=t.detail.value;this.hass.callService("light","turn_on",{entity_id:this.entity.entity_id,brightness_pct:e})}onCurrentChange(t){const e=t.detail.value;this.dispatchEvent(new CustomEvent("current-change",{detail:{value:e}}))}render(){return J`
      <mushroom-slider
        .value=${t=this.entity,null!=t.attributes.brightness?Math.max(Math.round(100*t.attributes.brightness/255),1):void 0}
        .disabled=${!qo(this.entity)}
        .inactive=${!Go(this.entity)}
        .showActive=${!0}
        min=${1}
        @change=${this.onChange}
        @current-change=${this.onCurrentChange}
      ></mushroom-slider>
    `;var t}static get styles(){return l`
      :host {
        --slider-color: rgb(var(--rgb-state-light));
        --slider-outline-color: transparent;
        --slider-bg-color: rgba(var(--rgb-state-light), 0.2);
      }
      mushroom-slider {
        --main-color: var(--slider-color);
        --bg-color: var(--slider-bg-color);
        --main-outline-color: var(--slider-outline-color);
      }
    `}};oc([Kt({attribute:!1})],PA.prototype,"hass",void 0),oc([Kt({attribute:!1})],PA.prototype,"entity",void 0),PA=oc([Bt("mushroom-light-brightness-control")],PA),o_(),Vt(),Oe(),pi(),ic();var jA=[[0,"#f00"],[.17,"#ff0"],[.33,"#0f0"],[.5,"#0ff"],[.66,"#00f"],[.83,"#f0f"],[1,"#f00"]],NA=class extends Nt{constructor(...t){super(...t),this._percent=0}_percentToRGB(t){const e=zf({mode:"hsv",h:360*t,s:1,v:1});return e?[Math.round(255*e.r),Math.round(255*e.g),Math.round(255*e.b)]:[0,0,0]}_rgbToPercent(t){const e=Tf({mode:"rgb",r:t[0]/255,g:t[1]/255,b:t[2]/255});return((null==e?void 0:e.h)||0)/360}onChange(t){const e=t.detail.value;this._percent=e;const o=this._percentToRGB(e/100);3===o.length&&this.hass.callService("light","turn_on",{entity_id:this.entity.entity_id,rgb_color:o})}render(){return J`
      <mushroom-slider
        .value=${this._percent||100*this._rgbToPercent(this.entity.attributes.rgb_color)}
        .disabled=${!qo(this.entity)}
        .inactive=${!Go(this.entity)}
        .min=${0}
        .max=${100}
        .showIndicator=${!0}
        @change=${this.onChange}
      ></mushroom-slider>
    `}static get styles(){return l`
      mushroom-slider {
        --gradient: -webkit-linear-gradient(left, ${s(jA.map(([t,e])=>`${e} ${100*t}%`).join(", "))});
      }
    `}};oc([Kt({attribute:!1})],NA.prototype,"hass",void 0),oc([Kt({attribute:!1})],NA.prototype,"entity",void 0),NA=oc([Bt("mushroom-light-color-control")],NA),We();var OA=t=>{const e=t/100;return[Math.round(BA(e)),Math.round(DA(e)),Math.round(HA(e))]},BA=t=>t<=66?255:ke(329.698727446*(t-60)**-.1332047592,0,255),DA=t=>{let e;return e=t<=66?99.4708025861*Math.log(t)-161.1195681661:288.1221695283*(t-60)**-.0755148492,ke(e,0,255)},HA=t=>t>=66?255:t<=19?0:ke(138.5177312231*Math.log(t-10)-305.0447927307,0,255);Vt(),Oe(),Re(),Nn(),pi(),ic();var LA,RA=class extends Nt{constructor(...t){super(...t),this._generateTemperatureGradient=vn((t,e)=>((t,e)=>{const o=[],n=(e-t)/10;for(let i=0;i<11;i++){const e=_k(OA(t+n*i));o.push([.1*i,e])}return o.map(([t,e])=>`${e} ${100*t}%`).join(", ")})(t,e))}onChange(t){t.stopPropagation();const e=t.detail.value;this.hass.callService("light","turn_on",{entity_id:this.entity.entity_id,color_temp_kelvin:e})}render(){var t,e;const o=null!=this.entity.attributes.color_temp_kelvin?this.entity.attributes.color_temp_kelvin:void 0,n=null!==(t=this.entity.attributes.min_color_temp_kelvin)&&void 0!==t?t:2700,i=null!==(e=this.entity.attributes.max_color_temp_kelvin)&&void 0!==e?e:6500,a=this._generateTemperatureGradient(n,i);return J`
      <mushroom-slider
        .value=${o}
        .disabled=${!qo(this.entity)}
        .inactive=${!Go(this.entity)}
        .min=${n}
        .max=${i}
        .showIndicator=${!0}
        @change=${this.onChange}
        style=${fe({"--temp-gradient":a})}
      ></mushroom-slider>
    `}static get styles(){return l`
      mushroom-slider {
        --gradient: -webkit-linear-gradient(left, var(--temp-gradient));
      }
    `}};oc([Kt({attribute:!1})],RA.prototype,"hass",void 0),oc([Kt({attribute:!1})],RA.prototype,"entity",void 0),RA=oc([Bt("mushroom-light-color-temp-control")],RA);var UA,VA,FA=kt(()=>{So(),D_(),Q_(),og(),ng(),LA=po(q_,po(G_,O_,A_),ko({icon_color:Co($o()),show_brightness_control:Co(vo()),show_color_temp_control:Co(vo()),show_color_control:Co(vo()),collapsible_controls:Co(vo()),use_light_color:Co(vo())}))}),KA=/* @__PURE__ */$t({LightCardEditor:()=>VA}),GA=kt(()=>{Vt(),Oe(),So(),pi(),D_(),Q_(),p_(),tg(),eg(),wk(),FA(),ic(),UA=[{name:"entity",selector:{entity:{domain:mk}}},V_,{type:"grid",name:"",schema:[{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},{name:"icon_color",selector:{ui_color:{}}}]},...L_(),{type:"grid",name:"",schema:[{name:"use_light_color",selector:{boolean:{}}},{name:"show_brightness_control",selector:{boolean:{}}},{name:"show_color_temp_control",selector:{boolean:{}}},{name:"show_color_control",selector:{boolean:{}}},{name:"collapsible_controls",selector:{boolean:{}}}]},...S_()],VA=class extends r_{constructor(...t){super(...t),this._translations=new U_(this,"card.light")}setConfig(t){uo(t,LA),this._config=t}render(){return this.hass&&this._config?J`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${UA}
        .computeLabel=${this._translations.computeLabel}
        .localizeValue=${this._translations.localizeValue}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `:et}_valueChanged(t){ge(this,"config-changed",{config:t.detail.value})}},oc([ne()],VA.prototype,"_config",void 0),VA=oc([Bt(pk)],VA)});Vt(),Oe(),He(),Re(),pi(),ec(),ac(),_c(),ou(),vc(),yc(),bc(),s_(),T_(),__(),wk(),ic(),oe();var qA={brightness_control:"mdi:brightness-4",color_temp_control:"mdi:thermometer",color_control:"mdi:palette"};b_({type:hk,name:"Mushroom Light Card",description:"Card for light entity"});var YA,WA,XA,ZA=class extends g_{static async getConfigElement(){return await Promise.all([Promise.resolve().then(()=>(GA(),KA)),Jl()]),document.createElement(pk)}static async getStubConfig(t){const e=Object.keys(t.states).filter(t=>mk.includes(t.split(".")[0]));return{type:`custom:${hk}`,entity:e[0]}}get _controls(){if(!this._config||!this._stateObj)return[];const t=this._stateObj,e=[];return this._config.show_brightness_control&&tn(t)&&e.push("brightness_control"),this._config.show_color_temp_control&&function(t){var e,o;return null!==(e=null===(o=t.attributes.supported_color_modes)||void 0===o?void 0:o.some(t=>[Xo.COLOR_TEMP].includes(t)))&&void 0!==e&&e}(t)&&e.push("color_temp_control"),this._config.show_color_control&&function(t){return Qo(t)}(t)&&e.push("color_control"),e}get hasControls(){return this._controls.length>0}setConfig(t){super.setConfig(ee({tap_action:{action:"toggle"},hold_action:{action:"more-info"}},t)),this.updateActiveControl(),this.updateBrightness()}_onControlTap(t,e){e.stopPropagation(),this._activeControl=t}updated(t){super.updated(t),this.hass&&t.has("hass")&&(this.updateActiveControl(),this.updateBrightness())}updateBrightness(){this.brightness=void 0;const t=this._stateObj;t&&(this.brightness=t.attributes.brightness)}onCurrentBrightnessChange(t){null!=t.detail.value&&(this.brightness=255*t.detail.value/100)}updateActiveControl(){const t=!!this._activeControl&&this._controls.includes(this._activeControl);this._activeControl=t?this._activeControl:this._controls[0]}_handleAction(t){jn(this,this.hass,this._config,t.detail.action)}render(){if(!this._config||!this.hass||!this._config.entity)return et;const t=this._stateObj;if(!t)return this.renderNotFound(this._config);const e=y_(this.hass,t,this._config.name),o=this._config.icon,n=wc(this._config),i=f_(t,n.icon_type);let a=this.hass.formatEntityState(t);null!=this.brightness&&(a=this.hass.formatEntityAttributeValue(t,"brightness",this.brightness));const r=Mo(this.hass),s=(!this._config.collapsible_controls||Go(t))&&this._controls.length;return J`
      <ha-card
        class=${he({"fill-container":n.fill_container})}
      >
        <mushroom-card .appearance=${n} ?rtl=${r}>
          <mushroom-state-item
            ?rtl=${r}
            .appearance=${n}
            @action=${this._handleAction}
            .actionHandler=${Pn({hasHold:qn(this._config.hold_action),hasDoubleClick:qn(this._config.double_tap_action)})}
          >
            ${i?this.renderPicture(i):this.renderIcon(t,o)}
            ${this.renderBadge(t)}
            ${this.renderStateInfo(t,n,e,a)};
          </mushroom-state-item>
          ${s?J`
                <div class="actions" ?rtl=${r}>
                  ${this.renderActiveControl(t)}
                  ${this.renderOtherControls()}
                </div>
              `:et}
        </mushroom-card>
      </ha-card>
    `}renderIcon(t,e){var o,n;const i=gk(t),a=Go(t),r={},s=null===(o=this._config)||void 0===o?void 0:o.icon_color;if(i&&(null===(n=this._config)||void 0===n?void 0:n.use_light_color)){const t=vk(i).join(",");r["--icon-color"]=`rgb(${t})`,r["--shape-color"]=`rgba(${t}, 0.25)`}else if(s){const t=n_(s);r["--icon-color"]=`rgb(${t})`,r["--shape-color"]=`rgba(${t}, 0.2)`}return J`
      <mushroom-shape-icon
        slot="icon"
        .disabled=${!a}
        style=${fe(r)}
      >
        <ha-state-icon
          .hass=${this.hass}
          .stateObj=${t}
          .icon=${e}
        ></ha-state-icon>
      </mushroom-shape-icon>
    `}renderOtherControls(){return J`
      ${this._controls.filter(t=>t!=this._activeControl).map(t=>J`
          <mushroom-button @click=${e=>this._onControlTap(t,e)}>
            <ha-icon .icon=${qA[t]}></ha-icon>
          </mushroom-button>
        `)}
    `}renderActiveControl(t){switch(this._activeControl){case"brightness_control":var e,o;const n=gk(t),i={},a=null===(e=this._config)||void 0===e?void 0:e.icon_color;if(n&&(null===(o=this._config)||void 0===o?void 0:o.use_light_color)){const t=vk(n).join(",");i["--slider-color"]=`rgb(${t})`,i["--slider-bg-color"]=`rgba(${t}, 0.2)`}else if(a){const t=n_(a);i["--slider-color"]=`rgb(${t})`,i["--slider-bg-color"]=`rgba(${t}, 0.2)`}return J`
          <mushroom-light-brightness-control
            .hass=${this.hass}
            .entity=${t}
            style=${fe(i)}
            @current-change=${this.onCurrentBrightnessChange}
          ></mushroom-light-brightness-control>
        `;case"color_temp_control":return J`
          <mushroom-light-color-temp-control
            .hass=${this.hass}
            .entity=${t}
          ></mushroom-light-color-temp-control>
        `;case"color_control":return J`
          <mushroom-light-color-control
            .hass=${this.hass}
            .entity=${t}
          ></mushroom-light-color-control>
        `;default:return et}}static get styles(){return[super.styles,v_,l`
        mushroom-state-item {
          cursor: pointer;
        }
        mushroom-shape-icon {
          --icon-color: rgb(var(--rgb-state-light));
          --shape-color: rgba(var(--rgb-state-light), 0.2);
        }
        mushroom-light-brightness-control,
        mushroom-light-color-temp-control,
        mushroom-light-color-control {
          flex: 1;
        }
      `]}};oc([ne()],ZA.prototype,"_activeControl",void 0),oc([ne()],ZA.prototype,"brightness",void 0),ZA=oc([Bt(hk)],ZA);var JA=kt(()=>{z_(),WA=`${YA=`${w_}-lock-card`}-editor`,XA=["lock"]});function QA(t){return t.state===nn}function tS(t){return t.state===en}function eS(t){switch(t.state){case on:case an:return!0;default:return!1}}JA(),pi(),Vt(),Oe(),pi(),ec(),ic();var oS,nS=[{icon:"mdi:lock",title:"lock",serviceName:"lock",isVisible:t=>QA(t),isDisabled:()=>!1},{icon:"mdi:lock-open",title:"unlock",serviceName:"unlock",isVisible:t=>tS(t),isDisabled:()=>!1},{icon:"mdi:lock-clock",isVisible:t=>eS(t),isDisabled:()=>!0},{icon:"mdi:door-open",title:"open",serviceName:"open",isVisible:t=>be(t,1)&&QA(t),isDisabled:t=>eS(t)}],iS=class extends Nt{constructor(...t){super(...t),this.fill=!1,this._translations=new Ds(this)}callService(t){t.stopPropagation();const e=t.target.entry;this.hass.callService("lock",e.serviceName,{entity_id:this.entity.entity_id})}render(){const t=Mo(this.hass),e=this._translations.localize;return J`
      <mushroom-button-group .fill=${this.fill} ?rtl=${t}
        >${nS.filter(t=>t.isVisible(this.entity)).map(t=>J`
            <mushroom-button
              .entry=${t}
              .title=${t.title?e(`editor.card.lock.${t.title}`):""}
              .disabled=${!qo(this.entity)||t.isDisabled(this.entity)}
              @click=${this.callService}
            >
              <ha-icon .icon=${t.icon}></ha-icon>
            </mushroom-button>
          `)}</mushroom-button-group
      >
    `}};oc([Kt({attribute:!1})],iS.prototype,"hass",void 0),oc([Kt({attribute:!1})],iS.prototype,"entity",void 0),oc([Kt({type:Boolean})],iS.prototype,"fill",void 0),iS=oc([Bt("mushroom-lock-buttons-control")],iS);var aS,rS,sS=kt(()=>{So(),D_(),Q_(),og(),ng(),oS=po(q_,po(G_,O_,A_))}),lS=/* @__PURE__ */$t({LockCardEditor:()=>rS}),cS=kt(()=>{Vt(),Oe(),So(),pi(),D_(),Q_(),p_(),tg(),eg(),sS(),ic(),aS=[{name:"entity",selector:{entity:{domain:XA}}},V_,{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},...L_(),...S_()],rS=class extends r_{constructor(...t){super(...t),this._translations=new U_(this)}setConfig(t){uo(t,oS),this._config=t}render(){return this.hass&&this._config?J`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${aS}
        .computeLabel=${this._translations.computeLabel}
        .localizeValue=${this._translations.localizeValue}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `:et}_valueChanged(t){ge(this,"config-changed",{config:t.detail.value})}},oc([ne()],rS.prototype,"_config",void 0),rS=oc([Bt(WA)],rS)});Vt(),Oe(),He(),Re(),pi(),ec(),ac(),_c(),vc(),yc(),bc(),T_(),__(),JA(),ic(),b_({type:YA,name:"Mushroom Lock Card",description:"Card for all lock entities"});var uS,dS,hS,pS=class extends g_{static async getConfigElement(){return await Promise.all([Promise.resolve().then(()=>(cS(),lS)),Jl()]),document.createElement(WA)}static async getStubConfig(t){const e=Object.keys(t.states).filter(t=>XA.includes(t.split(".")[0]));return{type:`custom:${YA}`,entity:e[0]}}get hasControls(){return!0}_handleAction(t){jn(this,this.hass,this._config,t.detail.action)}render(){if(!this._config||!this.hass||!this._config.entity)return et;const t=this._stateObj;if(!t)return this.renderNotFound(this._config);const e=y_(this.hass,t,this._config.name),o=this._config.icon,n=wc(this._config),i=f_(t,n.icon_type),a=Mo(this.hass);return J`
      <ha-card
        class=${he({"fill-container":n.fill_container})}
      >
        <mushroom-card .appearance=${n} ?rtl=${a}>
          <mushroom-state-item
            ?rtl=${a}
            .appearance=${n}
            @action=${this._handleAction}
            .actionHandler=${Pn({hasHold:qn(this._config.hold_action),hasDoubleClick:qn(this._config.double_tap_action)})}
          >
            ${i?this.renderPicture(i):this.renderIcon(t,o)}
            ${this.renderBadge(t)}
            ${this.renderStateInfo(t,n,e)};
          </mushroom-state-item>
          <div class="actions" ?rtl=${a}>
            <mushroom-lock-buttons-control
              .hass=${this.hass}
              .entity=${t}
              .fill=${"horizontal"!==n.layout}
            >
            </mushroom-lock-buttons-control>
          </div>
        </mushroom-card>
      </ha-card>
    `}renderIcon(t,e){const o=qo(t),n={"--icon-color":"rgb(var(--rgb-state-lock))","--shape-color":"rgba(var(--rgb-state-lock), 0.2)"};return tS(t)?(n["--icon-color"]="rgb(var(--rgb-state-lock-locked))",n["--shape-color"]="rgba(var(--rgb-state-lock-locked), 0.2)"):QA(t)?(n["--icon-color"]="rgb(var(--rgb-state-lock-unlocked))",n["--shape-color"]="rgba(var(--rgb-state-lock-unlocked), 0.2)"):eS(t)&&(n["--icon-color"]="rgb(var(--rgb-state-lock-pending))",n["--shape-color"]="rgba(var(--rgb-state-lock-pending), 0.2)"),J`
      <mushroom-shape-icon
        slot="icon"
        .disabled=${!o}
        style=${fe(n)}
      >
        <ha-state-icon
          .hass=${this.hass}
          .stateObj=${t}
          .icon=${e}
        ></ha-state-icon>
      </mushroom-shape-icon>
    `}static get styles(){return[super.styles,v_,l`
        mushroom-state-item {
          cursor: pointer;
        }
        mushroom-lock-buttons-control {
          flex: 1;
        }
      `]}};pS=oc([Bt(YA)],pS);var mS=kt(()=>{z_(),dS=`${uS=`${w_}-media-player-card`}-editor`,hS=["media_player"]});mS(),pi(),oe();var fS=(t,e)=>{if(!t)return[];const o=t.state;if("off"===o)return be(t,128)&&e.includes("on_off")?[{icon:"mdi:power",action:"turn_on"}]:[];const n=[];be(t,256)&&e.includes("on_off")&&n.push({icon:"mdi:power",action:"turn_off"});const i=!0===t.attributes.assumed_state,a=t.attributes;return("playing"===o||"paused"===o||i)&&be(t,32768)&&e.includes("shuffle")&&n.push({icon:!0===a.shuffle?"mdi:shuffle":"mdi:shuffle-disabled",action:"shuffle_set"}),("playing"===o||"paused"===o||i)&&be(t,16)&&e.includes("previous")&&n.push({icon:"mdi:skip-previous",action:"media_previous_track"}),!i&&("playing"===o&&(be(t,1)||be(t,4096))||("paused"===o||"idle"===o)&&be(t,16384)||"on"===o&&(be(t,16384)||be(t,1)))&&e.includes("play_pause_stop")&&n.push({icon:"on"===o?"mdi:play-pause":"playing"!==o?"mdi:play":be(t,1)?"mdi:pause":"mdi:stop",action:"playing"!==o?"media_play":be(t,1)?"media_pause":"media_stop"}),i&&be(t,16384)&&e.includes("play_pause_stop")&&n.push({icon:"mdi:play",action:"media_play"}),i&&be(t,1)&&e.includes("play_pause_stop")&&n.push({icon:"mdi:pause",action:"media_pause"}),i&&be(t,4096)&&e.includes("play_pause_stop")&&n.push({icon:"mdi:stop",action:"media_stop"}),("playing"===o||"paused"===o||i)&&be(t,32)&&e.includes("next")&&n.push({icon:"mdi:skip-next",action:"media_next_track"}),("playing"===o||"paused"===o||i)&&be(t,262144)&&e.includes("repeat")&&n.push({icon:"all"===a.repeat?"mdi:repeat":"one"===a.repeat?"mdi:repeat-once":"mdi:repeat-off",action:"repeat_set"}),n.length>0?n:[]},_S=(t,e,o)=>{let n={};"shuffle_set"===o?n={shuffle:!e.attributes.shuffle}:"repeat_set"===o?n={repeat:"all"===e.attributes.repeat?"one":"off"===e.attributes.repeat?"all":"off"}:"volume_mute"===o&&(n={is_volume_muted:!e.attributes.is_volume_muted}),t.callService("media_player",o,ee({entity_id:e.entity_id},n))};Vt(),Oe(),pi(),ic();var gS=class extends Nt{constructor(...t){super(...t),this.fill=!1}_handleClick(t){t.stopPropagation();const e=t.target.action;_S(this.hass,this.entity,e)}render(){const t=Mo(this.hass),e=fS(this.entity,this.controls);return J`
      <mushroom-button-group .fill=${this.fill} ?rtl=${t}>
        ${e.map(t=>J`
            <mushroom-button
              .action=${t.action}
              @click=${this._handleClick}
            >
              <ha-icon .icon=${t.icon}></ha-icon>
            </mushroom-button>
          `)}
      </mushroom-button-group>
    `}};oc([Kt({attribute:!1})],gS.prototype,"hass",void 0),oc([Kt({attribute:!1})],gS.prototype,"entity",void 0),oc([Kt({attribute:!1})],gS.prototype,"controls",void 0),oc([Kt({type:Boolean})],gS.prototype,"fill",void 0),gS=oc([Bt("mushroom-media-player-media-control")],gS),Vt(),Oe(),pi(),ic();var vS,yS,bS,wS=class extends Nt{constructor(...t){super(...t),this.fill=!1}handleSliderChange(t){const e=t.detail.value;this.hass.callService("media_player","volume_set",{entity_id:this.entity.entity_id,volume_level:e/100})}handleSliderCurrentChange(t){let e=t.detail.value;this.dispatchEvent(new CustomEvent("current-change",{detail:{value:e}}))}handleClick(t){t.stopPropagation();const e=t.target.action;_S(this.hass,this.entity,e)}render(){var t,e,o;if(!this.entity)return et;const n=null!=(i=this.entity).attributes.volume_level?100*i.attributes.volume_level:void 0;var i;const a=Mo(this.hass),r=(null===(t=this.controls)||void 0===t?void 0:t.includes("volume_set"))&&be(this.entity,4),s=(null===(e=this.controls)||void 0===e?void 0:e.includes("volume_mute"))&&be(this.entity,8),l=(null===(o=this.controls)||void 0===o?void 0:o.includes("volume_buttons"))&&be(this.entity,1024);return J`
      <mushroom-button-group
        .fill=${this.fill&&!r}
        ?rtl=${a}
      >
        ${r?J` <mushroom-slider
              .value=${n}
              .disabled=${!qo(this.entity)||Yo(this.entity)}
              .inactive=${!Go(this.entity)}
              .showActive=${!0}
              .min=${0}
              .max=${100}
              @change=${this.handleSliderChange}
              @current-change=${this.handleSliderCurrentChange}
            />`:et}
        ${s?J`
              <mushroom-button
                .action=${"volume_mute"}
                .disabled=${!qo(this.entity)||Yo(this.entity)}
                @click=${this.handleClick}
              >
                <ha-icon
                  .icon=${this.entity.attributes.is_volume_muted?"mdi:volume-off":"mdi:volume-high"}
                ></ha-icon>
              </mushroom-button>
            `:void 0}
        ${l?J`
              <mushroom-button
                .action=${"volume_down"}
                .disabled=${!qo(this.entity)||Yo(this.entity)}
                @click=${this.handleClick}
              >
                <ha-icon icon="mdi:volume-minus"></ha-icon
              ></mushroom-button>
            `:void 0}
        ${l?J`
              <mushroom-button
                .action=${"volume_up"}
                .disabled=${!qo(this.entity)||Yo(this.entity)}
                @click=${this.handleClick}
              >
                <ha-icon icon="mdi:volume-plus"></ha-icon
              ></mushroom-button>
            `:void 0}
      </mushroom-button-group>
    `}static get styles(){return l`
      :host {
        --slider-color: rgb(var(--rgb-state-media-player));
        --slider-bg-color: rgba(var(--rgb-state-media-player), 0.2);
      }
      mushroom-slider {
        flex: 1;
        --main-color: var(--slider-color);
        --bg-color: var(--slider-bg-color);
      }
    `}};oc([Kt({attribute:!1})],wS.prototype,"hass",void 0),oc([Kt({attribute:!1})],wS.prototype,"entity",void 0),oc([Kt({type:Boolean})],wS.prototype,"fill",void 0),oc([Kt({attribute:!1})],wS.prototype,"controls",void 0),wS=oc([Bt("mushroom-media-player-volume-control")],wS);var kS,CS,$S=kt(()=>{So(),D_(),Q_(),og(),ng(),vS=["on_off","shuffle","previous","play_pause_stop","next","repeat"],yS=["volume_mute","volume_set","volume_buttons"],bS=po(q_,po(G_,O_,A_),ko({icon_color:Co($o()),use_media_info:Co(vo()),show_volume_level:Co(vo()),volume_controls:Co(go(yo(yS))),media_controls:Co(go(yo(vS))),collapsible_controls:Co(vo())}))}),ES=/* @__PURE__ */$t({MediaCardEditor:()=>CS}),xS=kt(()=>{Vt(),Oe(),So(),pi(),D_(),Q_(),p_(),tg(),eg(),$S(),ic(),kS=[{name:"entity",selector:{entity:{domain:hS}}},V_,{type:"grid",name:"",schema:[{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},{name:"icon_color",selector:{ui_color:{}}}]},...L_(),{type:"grid",name:"",schema:[{name:"use_media_info",selector:{boolean:{}}},{name:"show_volume_level",selector:{boolean:{}}}]},{type:"grid",name:"",schema:[{name:"volume_controls",selector:{select:{options:yS,mode:"list",multiple:!0,translation_key:"volume_controls"}}},{name:"media_controls",selector:{select:{options:vS,mode:"list",multiple:!0,translation_key:"media_controls"}}},{name:"collapsible_controls",selector:{boolean:{}}}]},...S_()],CS=class extends r_{constructor(...t){super(...t),this._translations=new U_(this,"card.media-player")}setConfig(t){uo(t,bS),this._config=t}render(){return this.hass&&this._config?J`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${kS}
        .computeLabel=${this._translations.computeLabel}
        .localizeValue=${this._translations.localizeValue}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `:et}_valueChanged(t){ge(this,"config-changed",{config:t.detail.value})}},oc([ne()],CS.prototype,"_config",void 0),CS=oc([Bt(dS)],CS)});Vt(),Oe(),He(),Re(),pi(),ec(),ac(),_c(),ou(),vc(),s_(),T_(),__(),mS(),ic();var AS={media_control:"mdi:play-pause",volume_control:"mdi:volume-high"};b_({type:uS,name:"Mushroom Media Card",description:"Card for media player entity"});var SS,TS,zS,MS=class extends g_{static async getConfigElement(){return await Promise.all([Promise.resolve().then(()=>(xS(),ES)),Jl()]),document.createElement(dS)}static async getStubConfig(t){const e=Object.keys(t.states).filter(t=>hS.includes(t.split(".")[0]));return{type:`custom:${uS}`,entity:e[0]}}get hasControls(){var t,e;return Boolean(null===(t=this._config)||void 0===t||null===(t=t.media_controls)||void 0===t?void 0:t.length)||Boolean(null===(e=this._config)||void 0===e||null===(e=e.volume_controls)||void 0===e?void 0:e.length)}get _controls(){if(!this._config||!this._stateObj)return[];const t=this._stateObj,e=[];return((t,e)=>fS(t,null!=e?e:[]).length>0)(t,this._config.media_controls)&&e.push("media_control"),((t,e)=>(null==e?void 0:e.includes("volume_buttons"))&&be(t,1024)||(null==e?void 0:e.includes("volume_mute"))&&be(t,8)||(null==e?void 0:e.includes("volume_set"))&&be(t,4))(t,this._config.volume_controls)&&e.push("volume_control"),e}_onControlTap(t,e){e.stopPropagation(),this._activeControl=t}setConfig(t){super.setConfig(t),this.updateActiveControl(),this.updateVolume()}updated(t){super.updated(t),this.hass&&t.has("hass")&&(this.updateActiveControl(),this.updateVolume())}updateVolume(){this.volume=void 0;const t=this._stateObj;t&&(this.volume=t.attributes.volume_level)}onCurrentVolumeChange(t){null!=t.detail.value&&(this.volume=t.detail.value/100)}updateActiveControl(){const t=!!this._activeControl&&this._controls.includes(this._activeControl);this._activeControl=t?this._activeControl:this._controls[0]}_handleAction(t){jn(this,this.hass,this._config,t.detail.action)}render(){if(!this._config||!this.hass||!this._config.entity)return et;const t=this._stateObj;if(!t)return this.renderNotFound(this._config);const e=function(t,e){var o,n=t.icon;if(!["unavailable","unknown","off"].includes(e.state)&&t.use_media_info)switch(null===(o=e.attributes.app_name)||void 0===o?void 0:o.toLowerCase()){case"spotify":return"mdi:spotify";case"google podcasts":return"mdi:google-podcast";case"plex":return"mdi:plex";case"soundcloud":return"mdi:soundcloud";case"youtube":return"mdi:youtube";case"oto music":return"mdi:music-circle";case"netflix":return"mdi:netflix";default:return}return n}(this._config,t),o=function(t,e,o){let n=y_(o,e,t.name);return!["unavailable","unknown","off"].includes(e.state)&&t.use_media_info&&e.attributes.media_title&&(n=e.attributes.media_title),n}(this._config,t,this.hass),n=wc(this._config),i=f_(t,n.icon_type);let a=function(t,e,o){let n=o.formatEntityState(e);return!["unavailable","unknown","off"].includes(e.state)&&t.use_media_info&&rn(e)||n}(this._config,t,this.hass);if(null!=this.volume&&this._config.show_volume_level){a+=` ⸱ ${this.hass.formatEntityAttributeValue(t,"volume_level",this.volume)}`}const r=Mo(this.hass),s=(!this._config.collapsible_controls||Go(t))&&this._controls.length;return J`
      <ha-card
        class=${he({"fill-container":n.fill_container})}
      >
        <mushroom-card .appearance=${n} ?rtl=${r}>
          <mushroom-state-item
            ?rtl=${r}
            .appearance=${n}
            @action=${this._handleAction}
            .actionHandler=${Pn({hasHold:qn(this._config.hold_action),hasDoubleClick:qn(this._config.double_tap_action)})}
          >
            ${i?this.renderPicture(i):this.renderIcon(t,e)}
            ${this.renderBadge(t)}
            ${this.renderStateInfo(t,n,o,a)};
          </mushroom-state-item>
          ${s?J`
                <div class="actions" ?rtl=${r}>
                  ${this.renderActiveControl(t,n.layout)}
                  ${this.renderOtherControls()}
                </div>
              `:et}
        </mushroom-card>
      </ha-card>
    `}renderIcon(t,e){var o;const n={},i=null===(o=this._config)||void 0===o?void 0:o.icon_color;if(i){const t=n_(i);n["--icon-color"]=`rgb(${t})`,n["--shape-color"]=`rgba(${t}, 0.2)`}return J`
      <mushroom-shape-icon
        slot="icon"
        .disabled=${!Go(t)}
        style=${fe(n)}
      >
        <ha-state-icon
          .hass=${this.hass}
          .stateObj=${t}
          .icon=${e}
        ></ha-state-icon
      ></mushroom-shape-icon>
    `}renderOtherControls(){return J`
      ${this._controls.filter(t=>t!=this._activeControl).map(t=>J`
          <mushroom-button @click=${e=>this._onControlTap(t,e)}>
            <ha-icon .icon=${AS[t]}></ha-icon>
          </mushroom-button>
        `)}
    `}renderActiveControl(t,e){var o,n,i,a;const r=null!==(o=null===(n=this._config)||void 0===n?void 0:n.media_controls)&&void 0!==o?o:[],s=null!==(i=null===(a=this._config)||void 0===a?void 0:a.volume_controls)&&void 0!==i?i:[];switch(this._activeControl){case"media_control":return J`
          <mushroom-media-player-media-control
            .hass=${this.hass}
            .entity=${t}
            .controls=${r}
            .fill=${"horizontal"!==e}
          >
          </mushroom-media-player-media-control>
        `;case"volume_control":{var l;const o={},n=null===(l=this._config)||void 0===l?void 0:l.icon_color;if(n){const t=n_(n);o["--slider-color"]=`rgb(${t})`,o["--slider-bg-color"]=`rgba(${t}, 0.2)`}return J`
          <mushroom-media-player-volume-control
            .hass=${this.hass}
            .entity=${t}
            .controls=${s}
            .fill=${"horizontal"!==e}
            style=${fe(o)}
            @current-change=${this.onCurrentVolumeChange}
          ></mushroom-media-player-volume-control>
        `}default:return et}}static get styles(){return[super.styles,v_,l`
        mushroom-state-item {
          cursor: pointer;
        }
        mushroom-shape-icon {
          --icon-color: rgb(var(--rgb-state-media-player));
          --shape-color: rgba(var(--rgb-state-media-player), 0.2);
        }
        mushroom-media-player-media-control,
        mushroom-media-player-volume-control {
          flex: 1;
        }
      `]}};oc([ne()],MS.prototype,"_activeControl",void 0),oc([ne()],MS.prototype,"volume",void 0),MS=oc([Bt(uS)],MS);var IS=kt(()=>{z_(),TS=`${SS=`${w_}-number-card`}-editor`,zS=["number","input_number"]});IS(),Vt(),Oe(),pi(),ic();var PS,jS,NS=class extends Nt{onChange(t){const e=t.detail.value,o=this.entity.entity_id.split(".")[0];this.hass.callService(o,"set_value",{entity_id:this.entity.entity_id,value:e}).catch(()=>{void 0!==this._pendingState&&this._clearPreview()})}onSliderChange(t){const e=t.detail.value;e!==Number(this.entity.state)&&(this._pendingState=this.entity.state,this._setPreview(e)),this.onChange(t)}onCurrentChange(t){const e=t.detail.value;void 0!==e?(this._pendingState=void 0,this._setPreview(e)):this._clearPreview()}willUpdate(t){super.willUpdate(t),!t.has("entity")||void 0===this._pendingState||this.entity.state===this._pendingState&&qo(this.entity)||this._clearPreview()}_setPreview(t){this._currentValue=t,this._dispatchCurrentChange(t)}_clearPreview(){this._pendingState=void 0,this._currentValue=void 0,this._dispatchCurrentChange(void 0)}_dispatchCurrentChange(t){this.dispatchEvent(new CustomEvent("current-change",{detail:{value:t}}))}render(){var t,e;const o=null!==(t=this._currentValue)&&void 0!==t?t:Number(this.entity.state),n=null!==(e=Te(this.entity,this.hass.entities[this.entity.entity_id]))&&void 0!==e?e:ze(this.entity.state);return"buttons"===this.displayMode?J`
        <mushroom-input-number
          .locale=${this.hass.locale}
          .value=${isNaN(o)?void 0:o}
          .min=${this.entity.attributes.min}
          .max=${this.entity.attributes.max}
          .step=${this.entity.attributes.step}
          .disabled=${!qo(this.entity)}
          .formatOptions=${n}
          @change=${this.onChange}
        ></mushroom-input-number>
      `:J`
      <mushroom-slider
        .value=${isNaN(o)?void 0:o}
        .disabled=${!qo(this.entity)}
        .inactive=${!Go(this.entity)}
        .showActive=${!0}
        .min=${this.entity.attributes.min}
        .max=${this.entity.attributes.max}
        .step=${this.entity.attributes.step}
        @change=${this.onSliderChange}
        @current-change=${this.onCurrentChange}
      ></mushroom-slider>
    `}static get styles(){return l`
      :host {
        --slider-color: rgb(var(--rgb-state-number));
        --slider-outline-color: transparent;
        --slider-bg-color: rgba(var(--rgb-state-number), 0.2);
      }
      mushroom-slider {
        --main-color: var(--slider-color);
        --bg-color: var(--slider-bg-color);
        --main-outline-color: var(--slider-outline-color);
      }
    `}};oc([Kt({attribute:!1})],NS.prototype,"hass",void 0),oc([Kt({attribute:!1})],NS.prototype,"entity",void 0),oc([Kt({attribute:!1})],NS.prototype,"displayMode",void 0),oc([ne()],NS.prototype,"_currentValue",void 0),NS=oc([Bt("mushroom-number-value-control")],NS);var OS,BS,DS=kt(()=>{So(),D_(),Q_(),og(),ng(),PS=["slider","buttons"],jS=po(q_,po(G_,O_,A_),ko({icon_color:Co($o()),display_mode:Co(yo(PS))}))}),HS=/* @__PURE__ */$t({NumberCardEditor:()=>BS}),LS=kt(()=>{Vt(),Oe(),So(),pi(),D_(),Q_(),p_(),tg(),eg(),DS(),ic(),oe(),OS=[{name:"entity",selector:{entity:{domain:zS}}},V_,{type:"grid",name:"",schema:[{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},{name:"icon_color",selector:{ui_color:{}}}]},...L_(),{name:"display_mode",selector:{select:{options:["default",...PS],mode:"dropdown",translation_key:"display_mode"}}},...S_()],BS=class extends r_{constructor(...t){super(...t),this._translations=new U_(this,"card.number")}setConfig(t){uo(t,jS),this._config=t}render(){if(!this.hass||!this._config)return et;const t=ee({},this._config);return t.display_mode||(t.display_mode="default"),J`
      <ha-form
        .hass=${this.hass}
        .data=${t}
        .schema=${OS}
        .computeLabel=${this._translations.computeLabel}
        .localizeValue=${this._translations.localizeValue}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(t){const e=ee({},t.detail.value);"default"===e.display_mode&&delete e.display_mode,ge(this,"config-changed",{config:e})}},oc([ne()],BS.prototype,"_config",void 0),BS=oc([Bt(TS)],BS)});Vt(),Oe(),He(),Re(),pi(),ec(),ac(),_c(),ou(),vc(),yc(),bc(),s_(),T_(),__(),IS(),ic(),b_({type:SS,name:"Mushroom Number Card",description:"Card for number and input number entity"});var RS,US,VS,FS=class extends g_{static async getConfigElement(){return await Promise.all([Promise.resolve().then(()=>(LS(),HS)),Jl()]),document.createElement(TS)}static async getStubConfig(t){const e=Object.keys(t.states).filter(t=>zS.includes(t.split(".")[0]));return{type:`custom:${SS}`,entity:e[0]}}get hasControls(){return!0}_handleAction(t){jn(this,this.hass,this._config,t.detail.action)}onCurrentValueChange(t){this.value=t.detail.value}render(){var t;if(!this._config||!this.hass||!this._config.entity)return et;const e=this._stateObj;if(!e)return this.renderNotFound(this._config);const o=y_(this.hass,e,this._config.name),n=this._config.icon,i=wc(this._config),a=f_(e,i.icon_type);let r=this.hass.formatEntityState(e);void 0!==this.value&&(r=this.hass.formatEntityState(e,this.value.toString()));const s=Mo(this.hass),l={},c=null===(t=this._config)||void 0===t?void 0:t.icon_color;if(c){const t=n_(c);l["--slider-color"]=`rgb(${t})`,l["--slider-bg-color"]=`rgba(${t}, 0.2)`}return J`
      <ha-card
        class=${he({"fill-container":i.fill_container})}
      >
        <mushroom-card .appearance=${i} ?rtl=${s}>
          <mushroom-state-item
            ?rtl=${s}
            .appearance=${i}
            @action=${this._handleAction}
            .actionHandler=${Pn({hasHold:qn(this._config.hold_action),hasDoubleClick:qn(this._config.double_tap_action)})}
          >
            ${a?this.renderPicture(a):this.renderIcon(e,n)}
            ${this.renderBadge(e)}
            ${this.renderStateInfo(e,i,o,r)};
          </mushroom-state-item>
          <div class="actions" ?rtl=${s}>
            <mushroom-number-value-control
              .hass=${this.hass}
              .entity=${e}
              .displayMode=${this._config.display_mode}
              style=${fe(l)}
              @current-change=${this.onCurrentValueChange}
            ></mushroom-number-value-control>
          </div>
        </mushroom-card>
      </ha-card>
    `}renderIcon(t,e){var o;const n=Go(t),i={},a=null===(o=this._config)||void 0===o?void 0:o.icon_color;if(a){const t=n_(a);i["--icon-color"]=`rgb(${t})`,i["--shape-color"]=`rgba(${t}, 0.2)`}return J`
      <mushroom-shape-icon
        slot="icon"
        .disabled=${!n}
        style=${fe(i)}
      >
        <ha-state-icon
          .hass=${this.hass}
          .stateObj=${t}
          .icon=${e}
        ></ha-state-icon>
      </mushroom-shape-icon>
    `}static get styles(){return[super.styles,v_,l`
        mushroom-state-item {
          cursor: pointer;
        }
        mushroom-shape-icon {
          --icon-color: rgb(var(--rgb-state-number));
          --shape-color: rgba(var(--rgb-state-number), 0.2);
        }
        mushroom-number-value-control {
          flex: 1;
        }
      `]}};oc([ne()],FS.prototype,"value",void 0),FS=oc([Bt(SS)],FS);var KS,GS=kt(()=>{z_(),US=`${RS=`${w_}-person-card`}-editor`,VS=["person","device_tracker"]});function qS(t,e){const o=t.state;return"unknown"===o?"var(--rgb-state-person-unknown)":"not_home"===o?"var(--rgb-state-person-not-home)":"home"===o?"var(--rgb-state-person-home)":e.some(t=>o===t.attributes.friendly_name)?"var(--rgb-state-person-zone)":"var(--rgb-state-person-home)"}GS(),pi();var YS,WS,XS,ZS=kt(()=>{So(),D_(),Q_(),og(),ng(),KS=po(q_,po(G_,O_,A_))}),JS=/* @__PURE__ */$t({SwitchCardEditor:()=>XS}),QS=kt(()=>{Vt(),Oe(),So(),pi(),D_(),Q_(),p_(),tg(),eg(),ZS(),ic(),YS=["more-info","navigate","url","perform-action","assist","none"],WS=[{name:"entity",selector:{entity:{domain:VS}}},V_,{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},...L_(),...S_(YS)],XS=class extends r_{constructor(...t){super(...t),this._translations=new U_(this)}setConfig(t){uo(t,KS),this._config=t}render(){return this.hass&&this._config?J`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${WS}
        .computeLabel=${this._translations.computeLabel}
        .localizeValue=${this._translations.localizeValue}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `:et}_valueChanged(t){ge(this,"config-changed",{config:t.detail.value})}},oc([ne()],XS.prototype,"_config",void 0),XS=oc([Bt(US)],XS)});Vt(),Oe(),He(),Re(),pi(),ec(),ac(),_c(),ou(),vc(),yc(),bc(),T_(),__(),GS(),ic(),b_({type:RS,name:"Mushroom Person Card",description:"Card for person entity"});var tT,eT,oT,nT=class extends g_{static async getConfigElement(){return await Promise.all([Promise.resolve().then(()=>(QS(),JS)),Jl()]),document.createElement(US)}static async getStubConfig(t){const e=Object.keys(t.states).filter(t=>VS.includes(t.split(".")[0]));return{type:`custom:${RS}`,entity:e[0]}}_handleAction(t){jn(this,this.hass,this._config,t.detail.action)}render(){if(!this._config||!this.hass||!this._config.entity)return et;const t=this._stateObj;if(!t)return this.renderNotFound(this._config);const e=y_(this.hass,t,this._config.name),o=this._config.icon,n=wc(this._config),i=f_(t,n.icon_type),a=Mo(this.hass);return J`
      <ha-card
        class=${he({"fill-container":n.fill_container})}
      >
        <mushroom-card .appearance=${n} ?rtl=${a}>
          <mushroom-state-item
            ?rtl=${a}
            .appearance=${n}
            @action=${this._handleAction}
            .actionHandler=${Pn({hasHold:qn(this._config.hold_action),hasDoubleClick:qn(this._config.double_tap_action)})}
          >
            ${i?this.renderPicture(i):this.renderIcon(t,o)}
            ${this.renderBadge(t)}
            ${this.renderStateInfo(t,n,e)};
          </mushroom-state-item>
        </mushroom-card>
      </ha-card>
    `}renderStateBadge(t){const e=Object.values(this.hass.states).filter(t=>t.entity_id.startsWith("zone."));return J`
      <mushroom-badge-icon
        slot="badge"
        .icon=${function(t,e){const o=t.state;if("unknown"===o)return"mdi:help";if("not_home"===o)return"mdi:home-export-outline";if("home"===o)return"mdi:home";const n=e.find(t=>o===t.attributes.friendly_name);return n&&n.attributes.icon?n.attributes.icon:"mdi:home"}(t,e)}
        style=${fe({"--main-color":`rgb(${qS(t,e)})`})}
      ></mushroom-badge-icon>
    `}renderBadge(t){return qo(t)?this.renderStateBadge(t):super.renderBadge(t)}static get styles(){return[super.styles,v_,l`
        mushroom-state-item {
          cursor: pointer;
        }
      `]}};nT=oc([Bt(RS)],nT);var iT=kt(()=>{z_(),eT=`${tT=`${w_}-select-card`}-editor`,oT=["input_select","select"]});function aT(t){return null!=t.state?t.state:void 0}iT(),Vt(),Oe(),ic();var rT,sT=class extends Nt{_selectChanged(t){const e=t.detail.item.value,o=aT(this.entity);e&&e!==o&&this._setValue(e)}_setValue(t){const e=this.entity.entity_id.split(".")[0];this.hass.callService(e,"select_option",{entity_id:this.entity.entity_id,option:t})}render(){const t=aT(this.entity),e=(o=this.entity,null!==(n=o.attributes.options)&&void 0!==n?n:[]);var o,n;return J`
      <ha-control-select-menu
        show-arrow
        hide-label
        .hass=${this.hass}
        .value=${null!=t?t:""}
        .options=${e.map(t=>({value:t,label:this.hass.formatEntityState(this.entity,t)}))}
        @wa-select=${this._selectChanged}
      ></ha-control-select-menu>
    `}static get styles(){return l`
      :host {
        display: flex;
        height: 100%;
        align-items: center;
      }
      ha-control-select-menu {
        width: 100%;
        --control-select-menu-height: var(--control-height);
        --control-select-menu-border-radius: var(--control-border-radius);
      }
    `}};oc([Kt()],sT.prototype,"hass",void 0),oc([Kt({attribute:!1})],sT.prototype,"entity",void 0),sT=oc([Bt("mushroom-select-option-control")],sT);var lT,cT,uT,dT=kt(()=>{So(),D_(),Q_(),og(),ng(),rT=po(q_,po(G_,O_,A_),ko({icon_color:Co($o())}))}),hT=/* @__PURE__ */$t({SelectCardEditor:()=>uT}),pT=kt(()=>{Vt(),Oe(),So(),pi(),D_(),Q_(),p_(),tg(),eg(),dT(),ic(),lT=["more-info","navigate","url","perform-action","assist","none"],cT=[{name:"entity",selector:{entity:{domain:oT}}},V_,{type:"grid",name:"",schema:[{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},{name:"icon_color",selector:{ui_color:{}}}]},...L_(),...S_(lT)],uT=class extends r_{constructor(...t){super(...t),this._translations=new U_(this)}setConfig(t){uo(t,rT),this._config=t}render(){return this.hass&&this._config?J`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${cT}
        .computeLabel=${this._translations.computeLabel}
        .localizeValue=${this._translations.localizeValue}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `:et}_valueChanged(t){ge(this,"config-changed",{config:t.detail.value})}},oc([ne()],uT.prototype,"_config",void 0),uT=oc([Bt(eT)],uT)});Vt(),Oe(),He(),Re(),pi(),ec(),ac(),_c(),ou(),vc(),yc(),bc(),s_(),T_(),__(),iT(),ic(),b_({type:tT,name:"Mushroom Select Card",description:"Card for select and input_select entities"});var mT,fT=class extends g_{static async getConfigElement(){return await Promise.all([Promise.resolve().then(()=>(pT(),hT)),Jl()]),document.createElement(eT)}static async getStubConfig(t){const e=Object.keys(t.states).filter(t=>oT.includes(t.split(".")[0]));return{type:`custom:${tT}`,entity:e[0]}}get hasControls(){return!0}_handleAction(t){jn(this,this.hass,this._config,t.detail.action)}render(){var t;if(!this._config||!this.hass||!this._config.entity)return et;const e=this._stateObj;if(!e)return this.renderNotFound(this._config);const o=y_(this.hass,e,this._config.name),n=this._config.icon,i=wc(this._config),a=f_(e,i.icon_type),r=Mo(this.hass),s=null===(t=this._config)||void 0===t?void 0:t.icon_color,l={};if(s){const t=n_(s);l["--card-primary-color"]=`rgb(${t})`,l["--mdc-theme-primary"]=`rgb(${t})`}return J`
      <ha-card
        class=${he({"fill-container":i.fill_container})}
      >
        <mushroom-card .appearance=${i} ?rtl=${r}>
          <mushroom-state-item
            ?rtl=${r}
            .appearance=${i}
            @action=${this._handleAction}
            .actionHandler=${Pn({hasHold:qn(this._config.hold_action),hasDoubleClick:qn(this._config.double_tap_action)})}
          >
            ${a?this.renderPicture(a):this.renderIcon(e,n)}
            ${this.renderBadge(e)}
            ${this.renderStateInfo(e,i,o)};
          </mushroom-state-item>
          <div class="actions" ?rtl=${r}>
            <mushroom-select-option-control
              style=${fe(l)}
              .hass=${this.hass}
              .entity=${e}
            ></mushroom-select-option-control>
          </div>
        </mushroom-card>
      </ha-card>
    `}renderIcon(t,e){var o;const n=Go(t),i={},a=null===(o=this._config)||void 0===o?void 0:o.icon_color;if(a){const t=n_(a);i["--icon-color"]=`rgb(${t})`,i["--shape-color"]=`rgba(${t}, 0.2)`}return J`
      <mushroom-shape-icon
        slot="icon"
        .disabled=${!n}
        style=${fe(i)}
      >
        <ha-state-icon
          .hass=${this.hass}
          .stateObj=${t}
          .icon=${e}
        ></ha-state-icon>
      </mushroom-shape-icon>
    `}static get styles(){return[super.styles,v_,l`
        .actions {
          overflow: visible;
          display: block;
        }
        mushroom-state-item {
          cursor: pointer;
        }
        mushroom-shape-icon {
          --icon-color: rgb(var(--rgb-state-entity));
          --shape-color: rgba(var(--rgb-state-entity), 0.2);
        }
        mushroom-select-option-control {
          flex: 1;
          --card-primary-color: rgb(var(--rgb-state-entity));
          --mdc-theme-primary: rgb(var(--rgb-state-entity));
        }
      `]}};fT=oc([Bt(tT)],fT);var _T,gT,vT=kt(()=>{Lt(),mT=t=>null!=t?t:et}),yT=kt(()=>{vT()});function bT(t){return _T.has(t)||gT.has(t)?`var(--${t}-color)`:function(t){return/^\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*$/.test(t)}(t)?`rgb(${t.split(",").map(t=>t.trim()).join(", ")})`:t}var wT,kT,CT,$T,ET,xT,AT,ST,TT,zT,MT,IT,PT,jT,NT,OT,BT,DT,HT=kt(()=>{_T=new Set(["primary","accent","red","pink","purple","deep-purple","indigo","blue","light-blue","cyan","teal","green","light-green","lime","yellow","amber","orange","deep-orange","brown","light-grey","grey","dark-grey","blue-grey","black","white"]),gT=new Set(["primary-text","secondary-text","disabled-text","disabled"])}),LT=kt(()=>{wT=/{%|{{/,kT=t=>wT.test(t)}),RT=kt(()=>{So(),pi(),ng(),oe(),CT=po(q_,ko({entity:Co($o()),area:Co($o()),primary:Co($o()),secondary:Co($o()),color:Co($o()),icon:Co($o()),picture:Co($o()),badge_icon:Co($o()),badge_text:Co($o()),badge_color:Co($o()),vertical:Co(vo()),multiline_secondary:Co(vo()),tap_action:Co(ni),hold_action:Co(ni),double_tap_action:Co(ni),icon_tap_action:Co(ni),icon_hold_action:Co(ni),icon_double_tap_action:Co(ni),features:Co(go(_o())),features_position:Co(yo(["bottom","inline"])),entity_id:Co(xo([$o(),go($o())])),icon_color:Co($o()),layout:Co($o()),fill_container:Co(vo())})),$T=t=>{const e=ee({},t);return e.icon_color&&(delete e.icon_color,null==e.color&&(e.color=t.icon_color)),e.layout&&(delete e.layout,null==e.vertical&&(e.vertical="vertical"===t.layout)),delete e.fill_container,e},ET=t=>Boolean(t.icon_color||t.layout||t.fill_container)}),UT=/* @__PURE__ */$t({MushroomTemplateCardEditor:()=>xT}),VT=kt(()=>{Vt(),Oe(),Nn(),So(),pi(),tg(),sb(),FT(),RT(),ic(),oe(),xT=class extends Nt{constructor(...t){super(...t),this._featureContext=vn(t=>({entity_id:t.entity,area_id:t.area})),this._schema=vn(t=>[{name:"context",flatten:!0,type:"expandable",icon:"mdi:shape",schema:[{name:"entity",selector:{entity:{}}},{name:"area",selector:{area:{}}}]},{name:"content",flatten:!0,type:"expandable",icon:"mdi:text-short",schema:[{name:"primary",selector:{template:{}}},{name:"secondary",selector:{template:{}}},{name:"color",selector:{template:{}}},{name:"icon",selector:{template:{}}},{name:"picture",selector:{template:{}}}]},{name:"badge",type:"expandable",flatten:!0,icon:"mdi:square-rounded-badge-outline",schema:[{name:"badge_icon",selector:{template:{}}},{name:"badge_text",selector:{template:{}}},{name:"badge_color",selector:{template:{}}}]},{name:"layout",type:"expandable",flatten:!0,icon:"mdi:image-text",schema:[{name:"content_layout",required:!0,selector:{select:{mode:"box",translation_key:"content_layout",options:["horizontal","vertical"].map(t=>({value:t,image:{src:`/static/images/form/tile_content_layout_${t}.svg`,src_dark:`/static/images/form/tile_content_layout_${t}_dark.svg`,flip_rtl:!0}}))}}},{name:"multiline_secondary",selector:{boolean:{}}}]},{name:"interactions",type:"expandable",flatten:!0,icon:"mdi:gesture-tap",schema:[{name:"tap_action",selector:{ui_action:{default_action:t?"more-info":"none"}}},{name:"",type:"divider"},{name:"icon_tap_action",selector:{ui_action:{default_action:t?TT(t):"none"}}},{name:"",type:"optional_actions",flatten:!0,schema:["hold_action","icon_hold_action","double_tap_action","icon_double_tap_action"].map(t=>({name:t,selector:{ui_action:{default_action:"none"}}}))}]}]),this._featuresSchema=vn((t,e,o)=>[{name:"features_position",required:!0,selector:{select:{mode:"box",translation_key:"features_position",options:["bottom","inline"].map(e=>({value:e,description:o(`features_position.options_description.${e}`),image:{src:`/static/images/form/tile_features_position_${e}.svg`,src_dark:`/static/images/form/tile_features_position_${e}_dark.svg`,flip_rtl:!0},disabled:t&&"inline"===e}))}}},...e?[{name:"features",selector:{ui_card_features:{}},context:{entity_id:"entity",area_id:"area"}}]:[]]),this._translations=new U_(this,"card.template"),this._done=()=>{this._legacyConfig=void 0},this._revertToLegacy=()=>{this._legacyConfig&&ge(this,"config-changed",{config:this._legacyConfig})}}connectedCallback(){super.connectedCallback(),this.hass&&!this._supportsFeaturesSelector&&bv()}get _supportsFeaturesSelector(){return ai(this.hass.connection.haVersion,2027,1)}setConfig(t){uo(t,CT),ET(t)?(this._legacyConfig=ee({},t),this._legacyConfig.type="custom:mushroom-legacy-template-card"):delete this._legacyConfig,this._config=$T(t)}get _computeLabel(){const{computeLabel:t}=this._translations;return e=>"features"===e.name?"":t(e)}render(){var t;if(!this.hass||!this._config)return et;const e=this._schema(this._config.entity),o=this._translations.localize,n=ee(ee({},this._config),{},{content_layout:this._config.vertical?"vertical":"horizontal"});n.features_position&&!n.vertical||(n.features_position="bottom");const i=this._supportsFeaturesSelector,a=this._featuresSchema("vertical"===n.content_layout,i,this._translations.localizeValue),r=this._featureContext(this._config);return J`
      ${this._legacyConfig?J`
            <ha-alert
              alert-type="info"
              .title=${o("migration.title")}
            >
              <div>
                ${o("migration.description",{link:J`
                    <a
                      href="https://github.com/piitaya/lovelace-mushroom/issues/1771"
                      target="_blank"
                      rel="noreferrer noopener"
                      >${o("migration.post")}</a
                    >
                  `})}
              </div>
              <div class="actions">
                <ha-button
                  appearance="plain"
                  size="small"
                  @click=${this._revertToLegacy}
                >
                  ${o("migration.revert")}
                </ha-button>
                <ha-button size="small" @click=${this._done}>
                  ${o("migration.ok")}
                </ha-button>
              </div>
            </ha-alert>
          `:et}
      <ha-form
        .hass=${this.hass}
        .data=${n}
        .schema=${e}
        .computeLabel=${this._computeLabel}
        .computeHelper=${this._translations.computeHelper}
        .localizeValue=${this._translations.localizeValue}
        @value-changed=${this._valueChanged}
      ></ha-form>
      <ha-expansion-panel outlined>
        <ha-icon slot="leading-icon" icon="mdi:list-box"></ha-icon>
        <h3 slot="header">
          ${this.hass.localize("ui.panel.lovelace.editor.card.generic.features")}
        </h3>
        <div class="content">
          <ha-form
            class="features-form"
            .hass=${this.hass}
            .data=${n}
            .schema=${a}
            .computeLabel=${this._computeLabel}
            .computeHelper=${this._translations.computeHelper}
            .localizeValue=${this._translations.localizeValue}
            @value-changed=${this._valueChanged}
          ></ha-form>
          ${i?et:J`
                <hui-card-features-editor
                  .hass=${this.hass}
                  .context=${r}
                  .features=${null!==(t=this._config.features)&&void 0!==t?t:[]}
                  @features-changed=${this._featuresChanged}
                  @edit-detail-element=${this._editDetailElement}
                ></hui-card-features-editor>
              `}
        </div>
      </ha-expansion-panel>
    `}_featuresChanged(t){if(t.stopPropagation(),!this._config||!this.hass)return;const e=t.detail.features,o=ee(ee({},this._config),{},{features:e});0===e.length&&delete o.features,ge(this,"config-changed",{config:o})}_editDetailElement(t){const e=t.detail.subElementConfig.index,o=this._config.features[e],n=this._featureContext(this._config);ge(this,"edit-sub-element",{config:o,saveConfig:t=>this._updateFeature(e,t),context:n,type:"feature"})}_updateFeature(t,e){const o=this._config.features.concat();o[t]=e;const n=ee(ee({},this._config),{},{features:o});ge(this,"config-changed",{config:n})}_valueChanged(t){if(t.stopPropagation(),!this._config||!this.hass)return;const e=t.detail.value,o=ee({features:this._config.features},e);o.content_layout&&(o.vertical="vertical"===o.content_layout,delete o.content_layout),o.vertical||delete o.vertical,o.features||delete o.features,ge(this,"config-changed",{config:o})}static get styles(){return[l`
        ha-form {
          display: block;
          margin-bottom: 24px;
        }
        .features-form {
          margin-bottom: 8px;
        }
        ha-expansion-panel {
          display: block;
          --expansion-panel-content-padding: 0;
          border-radius: 6px;
          --ha-card-border-radius: 6px;
        }
        ha-expansion-panel .content {
          padding: 12px;
        }
        ha-expansion-panel > *[slot="header"] {
          margin: 0;
          font-size: inherit;
          font-weight: inherit;
        }
        ha-expansion-panel ha-icon {
          color: var(--secondary-text-color);
        }
        ha-alert {
          margin-bottom: 16px;
          display: block;
        }
        ha-alert a {
          color: var(--primary-color);
        }
        ha-alert .actions {
          display: flex;
          width: 100%;
          flex: 1;
          align-items: flex-end;
          flex-direction: row;
          justify-content: flex-end;
          gap: 8px;
          margin-top: 8px;
          border-radius: 8px;
        }
      `]}},oc([Kt({attribute:!1})],xT.prototype,"hass",void 0),oc([ne()],xT.prototype,"_config",void 0),oc([ne()],xT.prototype,"_legacyConfig",void 0),xT=oc([Bt("mushroom-template-card-editor")],xT)}),FT=kt(()=>{Vt(),Oe(),He(),yT(),Re(),Nn(),AT=/* @__PURE__ */Et(mv()),pi(),HT(),LT(),fv(),T_(),ec(),RT(),_v(),Ag(),ic(),oe(),TT=t=>{const e=ve(t);return _e.has(e)||["button","input_button","scene"].includes(e)?"toggle":"none"},b_({type:"mushroom-template-card",name:"Mushroom Template",description:"Build your own Mushroom card using templates"}),zT=new Xg(1e3),MT=["icon","color","primary","secondary","picture","badge_icon","badge_color","badge_text"],(ST=class extends Nt{constructor(...t){super(...t),this._unsubRenderTemplates=/* @__PURE__ */new Map,this._featureContext=vn(t=>({entity_id:t.entity,area_id:t.area})),this._featurePosition=vn(t=>t.vertical?"bottom":t.features_position||"bottom"),this._featureLayout=vn(t=>{const e=t.features||[];if("inline"!==this._featurePosition(t))return{inline:[],below:e,columns:1};const o=e.slice(0,1),n=e.slice(1);return{inline:o,below:n,columns:Math.min(n.length,2)}})}static async getConfigElement(){return await Promise.all([Promise.resolve().then(()=>(VT(),UT)),Jl()]),document.createElement("mushroom-template-card-editor")}static getStubConfig(){return{type:"custom:mushroom-template-card",primary:"Hello, {{user}}",secondary:"How are you?",icon:"mdi:mushroom"}}connectedCallback(){super.connectedCallback(),this._tryConnect()}disconnectedCallback(){if(super.disconnectedCallback(),this._tryDisconnect(),this._config&&this._templateResults){const t=this._computeCacheKey();zT.set(t,this._templateResults)}}_computeCacheKey(){return(0,AT.default)(this._config)}willUpdate(t){if(super.willUpdate(t),this._config&&!this._templateResults){const t=this._computeCacheKey();zT.has(t)?this._templateResults=zT.get(t):this._templateResults={}}}updated(t){super.updated(t),this._config&&this.hass&&this._tryConnect()}_getTemplateKeyValue(t){var e;return this._config&&null!==(e=this._config[t])&&void 0!==e?e:""}async _tryConnect(){var t=this;MT.forEach(e=>{t._tryConnectKey(e)})}async _tryConnectKey(t){var e=this;if(void 0!==e._unsubRenderTemplates.get(t)||!e.hass||!e._config)return;const o=e._getTemplateKeyValue(t);if(kT(o))try{const n=Sn(e.hass.connection,o=>{e._templateResults=ee(ee({},e._templateResults),{},{[t]:o})},{template:o,entity_ids:e._config.entity_id,variables:{config:e._config,user:e.hass.user.name,entity:e._config.entity,area:e._config.area},strict:!0});e._unsubRenderTemplates.set(t,n),await n}catch(i){var n;const o={result:null!==(n=e._config[t])&&void 0!==n?n:"",listeners:{all:!1,domains:[],entities:[],time:!1}};e._templateResults=ee(ee({},e._templateResults),{},{[t]:o}),e._unsubRenderTemplates.delete(t)}}async _tryDisconnect(){var t=this;MT.forEach(e=>{t._tryDisconnectKey(e)})}async _tryDisconnectKey(t){const e=this._unsubRenderTemplates.get(t);if(e){this._unsubRenderTemplates.delete(t);try{await(await e)()}catch(o){if("not_found"!==o.code&&"template_error"!==o.code)throw o}}}setConfig(t){this._config=$T(t),this._config.entity&&(this._config.tap_action||(this._config.tap_action={action:"more-info"}),this._config.icon_tap_action||(this._config.icon_tap_action={action:TT(this._config.entity)}))}getValue(t){var e;const o=this._getTemplateKeyValue(t);return kT(o)?null===(e=this._templateResults)||void 0===e||null===(e=e[t])||void 0===e||null===(e=e.result)||void 0===e?void 0:e.toString():o}getCardSize(){var t,e,o,n,i;const a=this._config&&this._featurePosition(this._config),r=this._config?this._featureRows(this._config):0;return(Boolean((null===(t=this._config)||void 0===t?void 0:t.icon)||(null===(e=this._config)||void 0===e?void 0:e.picture)||(null===(o=this._config)||void 0===o?void 0:o.primary)||(null===(n=this._config)||void 0===n?void 0:n.secondary))||"inline"===a?1:0)+((null===(i=this._config)||void 0===i?void 0:i.vertical)?1:0)+r}getGridOptions(){var t,e,o,n,i,a,r;let s=6,l=0;l=Boolean((null===(t=this._config)||void 0===t?void 0:t.icon)||(null===(e=this._config)||void 0===e?void 0:e.picture)||(null===(o=this._config)||void 0===o?void 0:o.primary)||(null===(n=this._config)||void 0===n?void 0:n.secondary))?1:0;const c=this._config&&this._featurePosition(this._config),u=(null===(i=this._config)||void 0===i||null===(i=i.features)||void 0===i?void 0:i.length)||0;return this._config&&u&&("inline"===c?(s=12,l=1+this._featureRows(this._config)):l+=u),(null===(a=this._config)||void 0===a?void 0:a.vertical)&&(this._config.primary||this._config.secondary&&!this._config.icon)&&l++,(null===(r=this._config)||void 0===r?void 0:r.multiline_secondary)?{columns:s}:{columns:s,rows:l}}_handleAction(t){jn(this,this.hass,this._config,t.detail.action)}_handleIconAction(t){t.stopPropagation();const e={entity:this._config.entity,tap_action:this._config.icon_tap_action,hold_action:this._config.icon_hold_action,double_tap_action:this._config.icon_double_tap_action};jn(this,this.hass,e,t.detail.action)}get _hasCardAction(){var t,e,o;return qn(null===(t=this._config)||void 0===t?void 0:t.tap_action)||qn(null===(e=this._config)||void 0===e?void 0:e.hold_action)||qn(null===(o=this._config)||void 0===o?void 0:o.double_tap_action)}get _hasIconAction(){var t,e,o;return qn(null===(t=this._config)||void 0===t?void 0:t.icon_tap_action)||qn(null===(e=this._config)||void 0===e?void 0:e.icon_hold_action)||qn(null===(o=this._config)||void 0===o?void 0:o.icon_double_tap_action)}_featureRows(t){const{below:e,columns:o}=this._featureLayout(t);return Math.ceil(e.length/Math.max(o,1))}render(){var t;if(!this._config||!this.hass)return et;const e=this.getValue("icon"),o=this.getValue("color"),n=o?bT(o):void 0,i=this.getValue("primary"),a=this.getValue("secondary"),r=this.getValue("picture"),s=this.getValue("badge_icon"),l=this.getValue("badge_color"),c=this.getValue("badge_text"),u=l?bT(l):void 0,d=Jg(e),h={"--tile-color":n},p=this._featurePosition(this._config),m=this._featureLayout(this._config),f=this._config.multiline_secondary,_=this._featureContext(this._config),g=(m.inline.length>0||m.below.length>0)&&!e&&!r&&!i&&!a,v="grid"===this.layout&&"auto"!==(null===(t=this._config.grid_options)||void 0===t?void 0:t.rows),y=he({horizontal:"inline"===p,"has-features-below":"inline"===p&&m.below.length>0,"fixed-height":v,"feature-only":g}),b=he({vertical:Boolean(this._config.vertical),"fixed-info-height":v}),w={disabled:!this._hasIconAction,hasHold:qn(this._config.icon_hold_action),hasDoubleClick:qn(this._config.icon_double_tap_action)};return J`
      <ha-card style=${fe(h)}>
        <div
          class="background"
          @action=${this._handleAction}
          .actionHandler=${Pn({disabled:!this._hasCardAction,hasHold:qn(this._config.hold_action),hasDoubleClick:qn(this._config.double_tap_action)})}
          role=${mT(this._hasCardAction?"button":void 0)}
          tabindex=${mT(this._hasCardAction?"0":void 0)}
          aria-labelledby="info"
        >
          <ha-ripple .disabled=${!this._hasCardAction}></ha-ripple>
        </div>
        <div class="container ${y}">
          ${e||r||i||a||m.inline.length>0?J`<div class="row">
                ${e||r||i||a?J`<div class="content ${b}">
                      ${e||r?J`
                            <ha-tile-icon
                              @action=${this._handleIconAction}
                              .actionHandlerOptions=${w}
                              .interactive=${this._hasIconAction}
                              .imageUrl=${r?this.hass.hassUrl(r):void 0}
                              class=${d?"weather":""}
                            >
                              ${r?et:d?J`<div slot="icon">${d}</div>`:J`<ha-state-icon
                                      slot="icon"
                                      .icon=${e}
                                      .hass=${this.hass}
                                    ></ha-state-icon>`}
                              ${s||c?J`
                                    <ha-tile-badge
                                      style=${fe({"--badge-color":u})}
                                    >
                                      ${c?J`<span>${c}</span>`:J`<ha-icon .icon=${s}>
                                          </ha-icon>`}
                                    </ha-tile-badge>
                                  `:et}
                            </ha-tile-icon>
                          `:et}
                      ${i||a?J`
                            <ha-tile-info id="info">
                              <span slot="primary">${i}</span>
                              <span
                                slot="secondary"
                                class=${he({multiline:Boolean(f)})}
                                >${a}</span
                              >
                            </ha-tile-info>
                          `:et}
                    </div> `:et}
                ${m.inline.length>0?J`
                      <hui-card-features
                        class="features-inline"
                        .hass=${this.hass}
                        .context=${_}
                        .color=${n}
                        .features=${m.inline}
                        .position=${p}
                      ></hui-card-features>
                    `:et}
              </div>`:et}
          ${m.below.length>0?J`
                <hui-card-features
                  class="features-below"
                  .columns=${m.columns}
                  .hass=${this.hass}
                  .context=${_}
                  .color=${n}
                  .features=${m.below}
                  .position=${"bottom"}
                ></hui-card-features>
              `:et}
        </div>
      </ha-card>
    `}}).styles=[kg,l`
      :host {
        --tile-color: var(--state-inactive-color);
        -webkit-tap-highlight-color: transparent;
      }
      ha-card:has(.background:focus-visible) {
        --shadow-default: var(--ha-card-box-shadow, 0 0 0 0 transparent);
        --shadow-focus: 0 0 0 1px var(--tile-color);
        border-color: var(--tile-color);
        box-shadow: var(--shadow-default), var(--shadow-focus);
      }
      ha-card {
        --ha-ripple-color: var(--tile-color);
        --ha-ripple-hover-opacity: 0.04;
        --ha-ripple-pressed-opacity: 0.12;
        height: 100%;
        transition:
          box-shadow 180ms ease-in-out,
          border-color 180ms ease-in-out;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }
      [role="button"] {
        cursor: pointer;
        pointer-events: auto;
      }
      [role="button"]:focus {
        outline: none;
      }
      .background {
        position: absolute;
        top: 0;
        left: 0;
        bottom: 0;
        right: 0;
        border-radius: var(
          --ha-card-border-radius,
          var(--ha-border-radius-lg, 12px)
        );
        margin: calc(-1 * var(--ha-card-border-width, 1px));
        overflow: hidden;
      }
      .container {
        margin: calc(-1 * var(--ha-card-border-width, 1px));
        display: flex;
        flex-direction: column;
        flex: 1;
      }
      .row {
        display: flex;
        flex-direction: column;
        flex: 1;
        min-width: 0;
      }
      .container.horizontal .row {
        flex-direction: row;
      }

      .content {
        position: relative;
        display: flex;
        flex-direction: row;
        align-items: center;
        padding: 0 10px;
        min-height: var(--row-height, 56px);
        flex: 1;
        min-width: 0;
        box-sizing: border-box;
        pointer-events: none;
        gap: 10px;
      }
      .content:has(.multiline) {
        padding-top: 10px;
        padding-bottom: 10px;
      }

      .vertical {
        flex-direction: column;
        text-align: center;
        justify-content: center;
        padding: 10px var(--ha-space-2, 8px);
      }
      .vertical.fixed-info-height {
        gap: 2px;
        --ha-tile-info-gap: 2px;
        --ha-tile-info-primary-line-height: var(--ha-space-4);
        --ha-tile-info-primary-min-height: var(--ha-space-8);
        --ha-tile-info-min-height: var(--ha-space-12);
      }
      .vertical ha-tile-info {
        width: 100%;
        flex: none;
      }

      .multiline {
        white-space: pre-wrap;
      }

      ha-tile-icon {
        --tile-icon-color: var(--tile-color);
        position: relative;
        padding: 6px;
        margin: -6px;
      }
      ha-tile-icon.weather svg {
        width: 36px;
        height: 36px;
        display: flex;
      }
      ha-tile-icon.weather {
        --tile-icon-opacity: 0;
        --tile-icon-hover-opacity: 0;
        --tile-icon-border-radius: 0;
      }
      ha-tile-badge {
        position: absolute;
        top: 3px;
        right: 3px;
        inset-inline-end: 3px;
        inset-inline-start: initial;
        --tile-badge-background-color: var(
          --badge-color,
          var(--secondary-text-color)
        );
      }
      ha-tile-badge span {
        font-size: 0.8rem;
        font-weight: bold;
        height: 16px;
        line-height: 16px;
      }
      ha-tile-info {
        position: relative;
        min-width: 0;
        transition: background-color 180ms ease-in-out;
        box-sizing: border-box;
      }
      hui-card-features {
        --feature-color: var(--tile-color);
        padding: 0 var(--ha-space-3, 12px) var(--ha-space-3, 12px)
          var(--ha-space-3, 12px);
        min-width: 0;
      }
      .container.horizontal .features-inline {
        width: calc(50% - var(--column-gap, 0px) / 2 - var(--ha-space-3, 12px));
        flex: none;
        padding: 0 var(--ha-space-3, 12px);
        padding-inline-start: 0;
      }
      .container.horizontal:not(.has-features-below) .features-inline,
      .container.horizontal:not(.fixed-height) .features-inline {
        --feature-height: var(--ha-space-9, 36px);
      }
      .container.has-features-below .features-below {
        --ha-card-feature-column-gap: calc(
          var(--column-gap, 0px) + var(--ha-space-3, 12px) * 2
        );
        --ha-card-feature-divider: 1px solid
          var(--ha-color-border-neutral-quiet);
        --ha-card-feature-divider-inset: calc(
          var(--ha-space-3, 12px) + var(--column-gap, 0px) / 2
        );
      }
      .container.feature-only {
        justify-content: flex-end;
      }
      .container.feature-only hui-card-features {
        flex: 1;
        width: 100%;
        padding: var(--ha-space-3, 12px);
      }
      .container.feature-only.horizontal .row hui-card-features {
        padding: 0 var(--ha-space-3, 12px);
      }
      .container.feature-only.horizontal .features-below {
        flex: none;
        padding: 0 var(--ha-space-3, 12px) var(--ha-space-3, 12px)
          var(--ha-space-3, 12px);
      }
      .container.horizontal .content:not(:has(ha-tile-info)) {
        flex: none;
      }
      .container.horizontal:not(:has(ha-tile-info)) .row hui-card-features {
        width: auto;
        flex: 1;
      }
      .container.horizontal:not(:has(ha-tile-info)) .content {
        flex: none;
      }
    `],IT=ST,oc([Kt({attribute:!1})],IT.prototype,"hass",void 0),oc([Kt({attribute:!1})],IT.prototype,"layout",void 0),oc([ne()],IT.prototype,"_config",void 0),oc([ne()],IT.prototype,"_templateResults",void 0),oc([ne()],IT.prototype,"_unsubRenderTemplates",void 0),IT=oc([Bt("mushroom-template-card")],IT)}),KT=kt(()=>{z_(),jT=`${PT=`${w_}-title-card`}-editor`}),GT=kt(()=>{So(),pi(),ng(),NT=po(q_,ko({title:Co($o()),subtitle:Co($o()),alignment:Co($o()),title_tap_action:Co(ni),subtitle_tap_action:Co(ni)}))}),qT=/* @__PURE__ */$t({TitleCardEditor:()=>DT}),YT=kt(()=>{Vt(),Oe(),So(),pi(),Q_(),p_(),tg(),KT(),GT(),ic(),BT=[{name:"title",selector:{template:{}}},{name:"subtitle",selector:{template:{}}},{name:"alignment",selector:{select:{options:B_,mode:"dropdown",translation_key:"alignment"}}},{name:"title_tap_action",selector:{ui_action:{actions:OT=["navigate","url","perform-action","none"]}}},{name:"subtitle_tap_action",selector:{ui_action:{actions:OT}}}],DT=class extends r_{constructor(...t){super(...t),this._translations=new U_(this,"card.title")}setConfig(t){uo(t,NT),this._config=t}render(){return this.hass&&this._config?J`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${BT}
        .computeLabel=${this._translations.computeLabel}
        .localizeValue=${this._translations.localizeValue}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `:et}_valueChanged(t){ge(this,"config-changed",{config:t.detail.value})}},oc([ne()],DT.prototype,"_config",void 0),DT=oc([Bt(jT)],DT)});Vt(),Oe(),He(),yT(),pi(),ec(),vc(),yc(),bc(),p_(),fv(),T_(),KT(),ic(),oe();var WT=new Xg(1e3);b_({type:PT,name:"Mushroom Title Card",description:"Title and subtitle to separate sections"});var XT,ZT,JT,QT,tz=["title","subtitle"],ez=class extends r_{constructor(...t){super(...t),this._unsubRenderTemplates=/* @__PURE__ */new Map}static async getConfigElement(){return await Promise.all([Promise.resolve().then(()=>(YT(),qT)),Jl()]),document.createElement(jT)}static async getStubConfig(t){return{type:`custom:${PT}`,title:"Hello, {{ user }} !"}}getCardSize(){return 1}setConfig(t){tz.forEach(e=>{var o;(null===(o=this._config)||void 0===o?void 0:o[e])!==t[e]&&this._tryDisconnectKey(e)}),this._config=ee({title_tap_action:{action:"none"},subtitle_tap_action:{action:"none"}},t)}connectedCallback(){super.connectedCallback(),this._tryConnect()}disconnectedCallback(){if(super.disconnectedCallback(),this._tryDisconnect(),this._config&&this._templateResults){const t=this._computeCacheKey();WT.set(t,this._templateResults)}}_computeCacheKey(){return(0,yv.default)(this._config)}willUpdate(t){if(super.willUpdate(t),this._config&&!this._templateResults){const t=this._computeCacheKey();WT.has(t)?this._templateResults=WT.get(t):this._templateResults={}}}isTemplate(t){var e;const o=null===(e=this._config)||void 0===e?void 0:e[t];return"string"==typeof o&&o.includes("{")}getValue(t){var e,o;return this.isTemplate(t)?null===(e=this._templateResults)||void 0===e||null===(e=e[t])||void 0===e||null===(e=e.result)||void 0===e?void 0:e.toString():null===(o=this._config)||void 0===o?void 0:o[t]}_handleTitleAction(t){const e={tap_action:this._config.title_tap_action};jn(this,this.hass,e,t.detail.action)}_handleSubtitleAction(t){const e={tap_action:this._config.subtitle_tap_action};jn(this,this.hass,e,t.detail.action)}render(){if(!this._config||!this.hass)return et;const t=this.getValue("title"),e=this.getValue("subtitle");let o="";this._config.alignment&&(o=`align-${this._config.alignment}`);const n=Boolean(this._config.title_tap_action&&"none"!==this._config.title_tap_action.action),i=Boolean(this._config.subtitle_tap_action&&"none"!==this._config.subtitle_tap_action.action),a=Mo(this.hass);return J`
      <ha-card class="header ${o}" ?rtl=${a}>
        ${t?J`
              <div
                role=${mT(n?"button":void 0)}
                tabindex=${mT(n?"0":void 0)}
                class=${he({actionable:n})}
                @action=${this._handleTitleAction}
                .actionHandler=${Pn()}
              >
                <h1 class="title">${t}${this.renderArrow()}</h1>
              </div>
            `:et}
        ${e?J`
              <div
                role=${mT(i?"button":void 0)}
                tabindex=${mT(i?"0":void 0)}
                class=${he({actionable:i})}
                @action=${this._handleSubtitleAction}
                .actionHandler=${Pn()}
              >
                <h2 class="subtitle">${e}${this.renderArrow()}</h2>
              </div>
            `:et}
      </ha-card>
    `}renderArrow(){return J` <ha-icon
      .icon=${Mo(this.hass)?"mdi:chevron-left":"mdi:chevron-right"}
    ></ha-icon>`}updated(t){super.updated(t),this._config&&this.hass&&this._tryConnect()}async _tryConnect(){var t=this;tz.forEach(e=>{t._tryConnectKey(e)})}async _tryConnectKey(t){var e=this;if(void 0===e._unsubRenderTemplates.get(t)&&e.hass&&e._config&&e.isTemplate(t))try{var o;const n=Sn(e.hass.connection,o=>{e._templateResults=ee(ee({},e._templateResults),{},{[t]:o})},{template:null!==(o=e._config[t])&&void 0!==o?o:"",entity_ids:e._config.entity_id,variables:{config:e._config,user:e.hass.user.name},strict:!0});e._unsubRenderTemplates.set(t,n),await n}catch(i){var n;const o={result:null!==(n=e._config[t])&&void 0!==n?n:"",listeners:{all:!1,domains:[],entities:[],time:!1}};e._templateResults=ee(ee({},e._templateResults),{},{[t]:o}),e._unsubRenderTemplates.delete(t)}}async _tryDisconnect(){var t=this;tz.forEach(e=>{t._tryDisconnectKey(e)})}async _tryDisconnectKey(t){const e=this._unsubRenderTemplates.get(t);if(e){this._unsubRenderTemplates.delete(t);try{await(await e)()}catch(o){if("not_found"!==o.code&&"template_error"!==o.code)throw o}}}static get styles(){return[super.styles,v_,l`
        .header {
          display: block;
          padding: var(--title-padding);
          background: none;
          border: none;
          box-shadow: none;
          text-align: var(--card-text-align, inherit);
        }
        .header div * {
          margin: 0;
          white-space: pre-wrap;
        }
        .header div:not(:last-of-type) {
          margin-bottom: var(--title-spacing);
        }
        .actionable {
          cursor: pointer;
        }
        .header ha-icon {
          display: none;
        }
        .actionable ha-icon {
          display: inline-block;
          margin-left: 4px;
          transition: transform 180ms ease-in-out;
        }
        .actionable:hover ha-icon {
          transform: translateX(4px);
        }
        [rtl] .actionable ha-icon {
          margin-left: initial;
          margin-right: 4px;
        }
        [rtl] .actionable:hover ha-icon {
          transform: translateX(-4px);
        }
        .title {
          color: var(--title-color);
          font-size: var(--title-font-size);
          font-weight: var(--title-font-weight);
          line-height: var(--title-line-height);
          letter-spacing: var(--title-letter-spacing);
          --mdc-icon-size: var(--title-font-size);
        }
        .subtitle {
          color: var(--subtitle-color);
          font-size: var(--subtitle-font-size);
          font-weight: var(--subtitle-font-weight);
          line-height: var(--subtitle-line-height);
          letter-spacing: var(--subtitle-letter-spacing);
          --mdc-icon-size: var(--subtitle-font-size);
        }
        .align-start {
          text-align: start;
        }
        .align-end {
          text-align: end;
        }
        .align-center {
          text-align: center;
        }
        .align-justify {
          text-align: justify;
        }
      `]}};oc([ne()],ez.prototype,"_config",void 0),oc([ne()],ez.prototype,"_templateResults",void 0),oc([ne()],ez.prototype,"_unsubRenderTemplates",void 0),ez=oc([Bt(PT)],ez);var oz=kt(()=>{z_(),ZT=`${XT=`${w_}-update-card`}-editor`,JT=["update"],QT={on:"var(--rgb-state-update-on)",off:"var(--rgb-state-update-off)",installing:"var(--rgb-state-update-installing)"}});oz(),Vt(),Oe(),pi(),ic();var nz,iz=class extends Nt{constructor(...t){super(...t),this.fill=!1}_handleInstall(){this.hass.callService("update","install",{entity_id:this.entity.entity_id})}_handleSkip(t){t.stopPropagation(),this.hass.callService("update","skip",{entity_id:this.entity.entity_id})}get installDisabled(){if(!qo(this.entity))return!0;const t=this.entity.attributes.latest_version&&this.entity.attributes.skipped_version===this.entity.attributes.latest_version;return!Go(this.entity)&&!t||wn(this.entity)}get skipDisabled(){return!qo(this.entity)||(this.entity.attributes.latest_version&&this.entity.attributes.skipped_version===this.entity.attributes.latest_version||!Go(this.entity)||wn(this.entity))}render(){const t=Mo(this.hass);return J`
      <mushroom-button-group .fill=${this.fill} ?rtl=${t}>
        <mushroom-button
          .disabled=${this.skipDisabled}
          @click=${this._handleSkip}
        >
          <ha-icon icon="mdi:cancel"></ha-icon>
        </mushroom-button>
        <mushroom-button
          .disabled=${this.installDisabled}
          @click=${this._handleInstall}
        >
          <ha-icon icon="mdi:cellphone-arrow-down"></ha-icon>
        </mushroom-button>
      </mushroom-button-group>
    `}};oc([Kt({attribute:!1})],iz.prototype,"hass",void 0),oc([Kt({attribute:!1})],iz.prototype,"entity",void 0),oc([Kt({type:Boolean})],iz.prototype,"fill",void 0),iz=oc([Bt("mushroom-update-buttons-control")],iz);var az,rz,sz,lz=kt(()=>{So(),D_(),Q_(),og(),ng(),nz=po(q_,po(G_,O_,A_),ko({show_buttons_control:Co(vo()),collapsible_controls:Co(vo())}))}),cz=/* @__PURE__ */$t({UpdateCardEditor:()=>sz}),uz=kt(()=>{Vt(),Oe(),So(),pi(),D_(),Q_(),p_(),tg(),eg(),oz(),lz(),ic(),az=["more-info","navigate","url","perform-action","assist","none"],rz=[{name:"entity",selector:{entity:{domain:JT}}},V_,{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},...L_(),{type:"grid",name:"",schema:[{name:"show_buttons_control",selector:{boolean:{}}},{name:"collapsible_controls",selector:{boolean:{}}}]},...S_(az)],sz=class extends r_{constructor(...t){super(...t),this._translations=new U_(this,"card.update")}setConfig(t){uo(t,nz),this._config=t}render(){return this.hass&&this._config?J`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${rz}
        .computeLabel=${this._translations.computeLabel}
        .localizeValue=${this._translations.localizeValue}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `:et}_valueChanged(t){ge(this,"config-changed",{config:t.detail.value})}},oc([ne()],sz.prototype,"_config",void 0),sz=oc([Bt(ZT)],sz)});Vt(),Oe(),He(),Re(),pi(),ec(),ac(),_c(),vc(),yc(),bc(),T_(),__(),oz(),ic(),b_({type:XT,name:"Mushroom Update Card",description:"Card for update entity"});var dz,hz,pz,mz=class extends g_{static async getConfigElement(){return await Promise.all([Promise.resolve().then(()=>(uz(),cz)),Jl()]),document.createElement(ZT)}static async getStubConfig(t){const e=Object.keys(t.states).filter(t=>JT.includes(t.split(".")[0]));return{type:`custom:${XT}`,entity:e[0]}}get hasControls(){return!(!this._stateObj||!this._config)&&(Boolean(this._config.show_buttons_control)&&be(this._stateObj,1))}_handleAction(t){jn(this,this.hass,this._config,t.detail.action)}render(){if(!this._config||!this.hass||!this._config.entity)return et;const t=this._stateObj;if(!t)return this.renderNotFound(this._config);const e=y_(this.hass,t,this._config.name),o=this._config.icon,n=wc(this._config),i=f_(t,n.icon_type),a=Mo(this.hass),r=(!this._config.collapsible_controls||Go(t))&&this._config.show_buttons_control&&be(t,1);return J`
      <ha-card
        class=${he({"fill-container":n.fill_container})}
      >
        <mushroom-card .appearance=${n} ?rtl=${a}>
          <mushroom-state-item
            ?rtl=${a}
            .appearance=${n}
            @action=${this._handleAction}
            .actionHandler=${Pn({hasHold:qn(this._config.hold_action),hasDoubleClick:qn(this._config.double_tap_action)})}
          >
            ${i?this.renderPicture(i):this.renderIcon(t,o)}
            ${this.renderBadge(t)}
            ${this.renderStateInfo(t,n,e)};
          </mushroom-state-item>
          ${r?J`
                <div class="actions" ?rtl=${a}>
                  <mushroom-update-buttons-control
                    .hass=${this.hass}
                    .entity=${t}
                    .fill=${"horizontal"!==n.layout}
                  ></mushroom-update-buttons-control>
                </div>
              `:et}
        </mushroom-card>
      </ha-card>
    `}renderIcon(t,e){const o=wn(t),n=function(t,e){return e?QT.installing:QT[t]||"var(--rgb-grey)"}(t.state,o),i={"--icon-color":`rgb(${n})`,"--shape-color":`rgba(${n}, 0.2)`};return J`
      <mushroom-shape-icon
        slot="icon"
        .disabled=${!qo(t)}
        class=${he({pulse:o})}
        style=${fe(i)}
      >
        <ha-state-icon
          .hass=${this.hass}
          .stateObj=${t}
          .icon=${e}
        ></ha-state-icon>
      </mushroom-shape-icon>
    `}static get styles(){return[super.styles,v_,l`
        mushroom-state-item {
          cursor: pointer;
        }
        mushroom-shape-icon {
          --icon-color: rgb(var(--rgb-state-entity));
          --shape-color: rgba(var(--rgb-state-entity), 0.2);
        }
        mushroom-shape-icon.pulse {
          --shape-animation: 1s ease 0s infinite normal none running pulse;
        }
        mushroom-update-buttons-control {
          flex: 1;
        }
      `]}};mz=oc([Bt(XT)],mz);var fz=kt(()=>{z_(),hz=`${dz=`${w_}-vacuum-card`}-editor`,pz=["vacuum"]});function _z(t){switch(t.state){case kn:case"on":return!0;default:return!1}}function gz(t){return t.state===En}fz(),pi(),Vt(),Oe(),pi(),ic();var vz,yz,bz=(t,e,o)=>wz(t,e,o)&&(!e.isVisible||e.isVisible(t)),wz=(t,e,o)=>e.isSupported(t)&&o.includes(e.command),kz=[{icon:"mdi:power",serviceName:"turn_on",command:"on_off",isSupported:t=>be(t,1),isVisible:t=>!Go(t),isDisabled:()=>!1},{icon:"mdi:power",serviceName:"turn_off",command:"on_off",isSupported:t=>be(t,2),isVisible:t=>Go(t),isDisabled:()=>!1},{icon:"mdi:play",serviceName:"start",command:"start_pause",isSupported:t=>be(t,An),isVisible:t=>!_z(t),isDisabled:()=>!1},{icon:"mdi:pause",serviceName:"pause",command:"start_pause",isSupported:t=>be(t,8192)&&be(t,4),isVisible:t=>_z(t),isDisabled:()=>!1},{icon:"mdi:play-pause",serviceName:"start_pause",command:"start_pause",isSupported:t=>!be(t,8192)&&be(t,4),isDisabled:()=>!1},{icon:"mdi:stop",serviceName:"stop",command:"stop",isSupported:t=>be(t,8),isDisabled:t=>function(t){switch(t.state){case Cn:case"off":case $n:case En:return!0;default:return!1}}(t)},{icon:"mdi:target-variant",serviceName:"clean_spot",command:"clean_spot",isSupported:t=>be(t,xn),isDisabled:()=>!1},{icon:"mdi:map-marker",serviceName:"locate",command:"locate",isSupported:t=>be(t,512),isDisabled:t=>gz(t)},{icon:"mdi:home-map-marker",serviceName:"return_to_base",command:"return_home",isSupported:t=>be(t,16),isDisabled:()=>!1}],Cz=class extends Nt{constructor(...t){super(...t),this.fill=!1}callService(t){t.stopPropagation();const e=t.target.entry;this.hass.callService("vacuum",e.serviceName,{entity_id:this.entity.entity_id})}render(){const t=Mo(this.hass);return J`
      <mushroom-button-group .fill=${this.fill} ?rtl=${t}>
        ${kz.filter(t=>bz(this.entity,t,this.commands)).map(t=>J`
            <mushroom-button
              .entry=${t}
              .disabled=${!qo(this.entity)||t.isDisabled(this.entity)}
              @click=${this.callService}
            >
              <ha-icon .icon=${t.icon}></ha-icon>
            </mushroom-button>
          `)}
      </mushroom-button-group>
    `}};oc([Kt({attribute:!1})],Cz.prototype,"hass",void 0),oc([Kt({attribute:!1})],Cz.prototype,"entity",void 0),oc([Kt({attribute:!1})],Cz.prototype,"commands",void 0),oc([Kt({type:Boolean})],Cz.prototype,"fill",void 0),Cz=oc([Bt("mushroom-vacuum-commands-control")],Cz);var $z,Ez,xz=kt(()=>{So(),D_(),Q_(),og(),ng(),vz=["on_off","start_pause","stop","locate","clean_spot","return_home"],yz=po(q_,po(G_,O_,A_),ko({icon_color:Co($o()),icon_animation:Co(vo()),commands:Co(go($o()))}))}),Az=/* @__PURE__ */$t({VacuumCardEditor:()=>Ez}),Sz=kt(()=>{Vt(),Oe(),So(),pi(),D_(),Q_(),p_(),tg(),eg(),xz(),ic(),$z=[{name:"entity",selector:{entity:{domain:pz}}},V_,{type:"grid",name:"",schema:[{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},{name:"icon_color",selector:{ui_color:{}}},{name:"icon_animation",selector:{boolean:{}}}]},...L_(),{name:"commands",selector:{select:{mode:"list",multiple:!0,options:vz,translation_key:"commands"}}},...S_()],Ez=class extends r_{constructor(...t){super(...t),this._translations=new U_(this,"card.vacuum")}setConfig(t){uo(t,yz),this._config=t}render(){return this.hass&&this._config?J`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${$z}
        .computeLabel=${this._translations.computeLabel}
        .localizeValue=${this._translations.localizeValue}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `:et}_valueChanged(t){ge(this,"config-changed",{config:t.detail.value})}},oc([ne()],Ez.prototype,"_config",void 0),Ez=oc([Bt(hz)],Ez)});Vt(),Oe(),He(),Re(),pi(),ec(),ac(),_c(),vc(),yc(),bc(),s_(),T_(),__(),fz(),ic(),b_({type:dz,name:"Mushroom Vacuum Card",description:"Card for vacuum entity"});var Tz,zz=class extends g_{static async getConfigElement(){return await Promise.all([Promise.resolve().then(()=>(Sz(),Az)),Jl()]),document.createElement(hz)}static async getStubConfig(t){const e=Object.keys(t.states).filter(t=>pz.includes(t.split(".")[0]));return{type:`custom:${dz}`,entity:e[0]}}get hasControls(){var t,e,o;return!(!this._stateObj||!this._config)&&(e=this._stateObj,o=null!==(t=this._config.commands)&&void 0!==t?t:[],kz.some(t=>wz(e,t,o)))}_handleAction(t){jn(this,this.hass,this._config,t.detail.action)}render(){var t,e;if(!this._config||!this.hass||!this._config.entity)return et;const o=this._stateObj;if(!o)return this.renderNotFound(this._config);const n=y_(this.hass,o,this._config.name),i=this._config.icon,a=wc(this._config),r=f_(o,a.icon_type),s=Mo(this.hass),l=null!==(t=null===(e=this._config)||void 0===e?void 0:e.commands)&&void 0!==t?t:[];return J`
      <ha-card
        class=${he({"fill-container":a.fill_container})}
      >
        <mushroom-card .appearance=${a} ?rtl=${s}>
          <mushroom-state-item
            ?rtl=${s}
            .appearance=${a}
            @action=${this._handleAction}
            .actionHandler=${Pn({hasHold:qn(this._config.hold_action),hasDoubleClick:qn(this._config.double_tap_action)})}
          >
            ${r?this.renderPicture(r):this.renderIcon(o,i)}
            ${this.renderBadge(o)}
            ${this.renderStateInfo(o,a,n)};
          </mushroom-state-item>
          ${((t,e)=>kz.some(o=>bz(t,o,e)))(o,l)?J`
                <div class="actions" ?rtl=${s}>
                  <mushroom-vacuum-commands-control
                    .hass=${this.hass}
                    .entity=${o}
                    .commands=${l}
                    .fill=${"horizontal"!==a.layout}
                  >
                  </mushroom-vacuum-commands-control>
                </div>
              `:et}
        </mushroom-card>
      </ha-card>
    `}renderIcon(t,e){var o,n,i;const a={},r=null===(o=this._config)||void 0===o?void 0:o.icon_color;if(r){const t=n_(r);a["--icon-color"]=`rgb(${t})`,a["--shape-color"]=`rgba(${t}, 0.2)`}return J`
      <mushroom-shape-icon
        slot="icon"
        class=${he({returning:gz(t)&&Boolean(null===(n=this._config)||void 0===n?void 0:n.icon_animation),cleaning:_z(t)&&Boolean(null===(i=this._config)||void 0===i?void 0:i.icon_animation)})}
        style=${fe(a)}
        .disabled=${!Go(t)}
      >
        <ha-state-icon
          .hass=${this.hass}
          .stateObj=${t}
          .icon=${e}
        ></ha-state-icon
      ></mushroom-shape-icon>
    `}static get styles(){return[super.styles,v_,l`
        mushroom-state-item {
          cursor: pointer;
        }
        mushroom-shape-icon {
          --icon-color: rgb(var(--rgb-state-vacuum));
          --shape-color: rgba(var(--rgb-state-vacuum), 0.2);
        }
        .cleaning ha-state-icon {
          animation: 5s infinite linear cleaning;
        }
        .cleaning ha-state-icon {
          animation: 2s infinite linear returning;
        }
        mushroom-vacuum-commands-control {
          flex: 1;
        }
      `]}};zz=oc([Bt(dz)],zz),At(),oe();var Mz,Iz,Pz,jz=kt(()=>{So(),Tz=ko({type:$o(),visibility:_o()})}),Nz=kt(()=>{So(),D_(),jz(),Mz=po(Tz,A_,ko({entity:Co($o()),area:Co($o()),icon:Co($o()),color:Co($o()),label:Co($o()),content:Co($o()),picture:Co($o()),entity_id:Co(xo([$o(),go($o())]))}))}),Oz=/* @__PURE__ */$t({MushroomTemplateBadgeEditor:()=>Pz}),Bz=kt(()=>{Vt(),Oe(),So(),pi(),tg(),Nz(),ic(),Iz=[{name:"context",flatten:!0,type:"expandable",icon:"mdi:shape",schema:[{name:"entity",selector:{entity:{}}},{name:"area",selector:{area:{}}}]},{name:"content",flatten:!0,type:"expandable",icon:"mdi:text-short",schema:[{name:"label",selector:{template:{}}},{name:"content",selector:{template:{}}},{name:"color",selector:{template:{}}},{name:"icon",selector:{template:{}}},{name:"picture",selector:{template:{}}}]},{name:"interactions",type:"expandable",flatten:!0,icon:"mdi:gesture-tap",schema:[{name:"tap_action",selector:{ui_action:{default_action:"none"}}},{name:"",type:"optional_actions",flatten:!0,schema:["hold_action","double_tap_action"].map(t=>({name:t,selector:{ui_action:{default_action:"none"}}}))}]}],Pz=class extends Nt{constructor(...t){super(...t),this._translations=new U_(this,"badge.template")}setConfig(t){uo(t,Mz),this._config=t}render(){return this.hass&&this._config?J`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${Iz}
        .computeLabel=${this._translations.computeLabel}
        .computeHelper=${this._translations.computeHelper}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `:et}_valueChanged(t){ge(this,"config-changed",{config:t.detail.value})}},oc([Kt({attribute:!1})],Pz.prototype,"hass",void 0),oc([ne()],Pz.prototype,"_config",void 0),Pz=oc([Bt("mushroom-template-badge-editor")],Pz)});Vt(),Oe(),He(),yT(),Re(),pi(),HT(),ec(),_v(),Ag(),fv(),ic(),oe();var Dz=new Xg(1e3);!function(t){const o=window;o.customBadges=o.customBadges||[];const n=t.type.replace("-badge","").replace("mushroom-","");o.customBadges.push(ee(ee({},t),{},{preview:!0,documentationURL:`${e.url}/blob/main/docs/badges/${n}.md`}))}({type:"mushroom-template-badge",name:"Mushroom Template",description:"Build your own badge using templates"});var Hz=["icon","color","label","content","picture"],Lz=class extends Nt{constructor(...t){super(...t),this._unsubRenderTemplates=/* @__PURE__ */new Map}static async getConfigElement(){return await Promise.all([Promise.resolve().then(()=>(Bz(),Oz)),Jl()]),document.createElement("mushroom-template-badge-editor")}static async getStubConfig(t){return{type:"custom:mushroom-template-badge",content:"Hello",icon:"mdi:mushroom",color:"red"}}connectedCallback(){super.connectedCallback(),this._tryConnect()}disconnectedCallback(){if(super.disconnectedCallback(),this._tryDisconnect(),this._config&&this._templateResults){const t=this._computeCacheKey();Dz.set(t,this._templateResults)}}_computeCacheKey(){return(0,yv.default)(this._config)}willUpdate(t){if(super.willUpdate(t),this._config&&!this._templateResults){const t=this._computeCacheKey();Dz.has(t)?this._templateResults=Dz.get(t):this._templateResults={}}}updated(t){super.updated(t),this._config&&this.hass&&this._tryConnect()}async _tryConnect(){var t=this;Hz.forEach(e=>{t._tryConnectKey(e)})}async _tryConnectKey(t){var e=this;if(void 0===e._unsubRenderTemplates.get(t)&&e.hass&&e._config&&e.isTemplate(t))try{var o;const n=Sn(e.hass.connection,o=>{e._templateResults=ee(ee({},e._templateResults),{},{[t]:o})},{template:null!==(o=e._config[t])&&void 0!==o?o:"",entity_ids:e._config.entity_id,variables:{config:e._config,user:e.hass.user.name,entity:e._config.entity},strict:!0});e._unsubRenderTemplates.set(t,n),await n}catch(i){var n;const o={result:null!==(n=e._config[t])&&void 0!==n?n:"",listeners:{all:!1,domains:[],entities:[],time:!1}};e._templateResults=ee(ee({},e._templateResults),{},{[t]:o}),e._unsubRenderTemplates.delete(t)}}async _tryDisconnect(){var t=this;Hz.forEach(e=>{t._tryDisconnectKey(e)})}async _tryDisconnectKey(t){const e=this._unsubRenderTemplates.get(t);if(e){this._unsubRenderTemplates.delete(t);try{await(await e)()}catch(o){if("not_found"!==o.code&&"template_error"!==o.code)throw o}}}setConfig(t){Hz.forEach(e=>{var o,n;(null===(o=this._config)||void 0===o?void 0:o[e])===t[e]&&(null===(n=this._config)||void 0===n?void 0:n.entity)==t.entity||this._tryDisconnectKey(e)}),this._config=ee({tap_action:{action:"none"}},t)}get hasAction(){var t,e,o,n;return!(null===(t=this._config)||void 0===t?void 0:t.tap_action)||qn(null===(e=this._config)||void 0===e?void 0:e.tap_action)||qn(null===(o=this._config)||void 0===o?void 0:o.hold_action)||qn(null===(n=this._config)||void 0===n?void 0:n.double_tap_action)}render(){if(!this._config||!this.hass)return et;const t=this.getValue("icon"),e=this.getValue("color"),o=this.getValue("content"),n=this.getValue("label"),i=this.getValue("picture"),a=!!o,r=!!t||!!i,s={};e&&(s["--badge-color"]=bT(e));const l=Jg(t);return J`
      <div
        style=${fe(s)}
        class="badge ${he({"no-info":!a,"no-icon":!r})}"
        @action=${this._handleAction}
        .actionHandler=${Pn({hasHold:qn(this._config.hold_action),hasDoubleClick:qn(this._config.double_tap_action)})}
        role=${mT(this.hasAction?"button":void 0)}
        tabindex=${mT(this.hasAction?"0":void 0)}
      >
        <ha-ripple .disabled=${!this.hasAction}></ha-ripple>
        ${i?J`<img src=${i} aria-hidden="true" />`:l||(t?J`
                  <ha-state-icon
                    .hass=${this.hass}
                    .icon=${t}
                  ></ha-state-icon>
                `:et)}
        ${o?J`
              <span class="info">
                ${n?J`<span class="label">${n}</span>`:et}
                <span class="content">${o}</span>
              </span>
            `:et}
      </div>
    `}_handleAction(t){jn(this,this.hass,this._config,t.detail.action)}isTemplate(t){var e;const o=null===(e=this._config)||void 0===e?void 0:e[t];return"string"==typeof o&&o.includes("{")}getValue(t){var e,o;return this.isTemplate(t)?null===(e=this._templateResults)||void 0===e||null===(e=e[t])||void 0===e||null===(e=e.result)||void 0===e?void 0:e.toString():null===(o=this._config)||void 0===o?void 0:o[t]}static get styles(){return l`
      :host {
        -webkit-tap-highlight-color: transparent;
      }
      .badge {
        position: relative;
        --ha-ripple-color: var(--badge-color);
        --ha-ripple-hover-opacity: 0.04;
        --ha-ripple-pressed-opacity: 0.12;
        transition:
          box-shadow 180ms ease-in-out,
          border-color 180ms ease-in-out;
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        gap: 8px;
        height: var(--ha-badge-size, 36px);
        min-width: var(--ha-badge-size, 36px);
        padding: 0px 8px;
        box-sizing: border-box;
        width: auto;
        border-radius: var(
          --ha-badge-border-radius,
          calc(var(--ha-badge-size, 36px) / 2)
        );
        background: var(
          --ha-card-background,
          var(--card-background-color, white)
        );
        -webkit-backdrop-filter: var(--ha-card-backdrop-filter, none);
        backdrop-filter: var(--ha-card-backdrop-filter, none);
        border-width: var(--ha-card-border-width, 1px);
        box-shadow: var(--ha-card-box-shadow, none);
        border-style: solid;
        border-color: var(
          --ha-card-border-color,
          var(--divider-color, #e0e0e0)
        );
        --mdc-icon-size: 18px;
        text-align: center;
      }
      .badge:focus-visible {
        --shadow-default: var(--ha-card-box-shadow, 0 0 0 0 transparent);
        --shadow-focus: 0 0 0 1px var(--badge-color);
        border-color: var(--badge-color);
        box-shadow: var(--shadow-default), var(--shadow-focus);
      }
      button,
      [role="button"] {
        cursor: pointer;
      }
      button:focus,
      [role="button"]:focus {
        outline: none;
      }
      .info {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        padding-right: 4px;
        padding-inline-end: 4px;
        padding-inline-start: initial;
      }
      .label {
        font-size: 10px;
        font-style: normal;
        font-weight: 500;
        line-height: 10px;
        letter-spacing: 0.1px;
        color: var(--secondary-text-color);
      }
      .content {
        font-size: 12px;
        font-style: normal;
        font-weight: 500;
        line-height: 16px;
        letter-spacing: 0.1px;
        color: var(--primary-text-color);
      }
      svg {
        width: var(--mdc-icon-size);
        height: var(--mdc-icon-size);
        display: flex;
      }
      ha-state-icon {
        color: var(--badge-color);
        line-height: 0;
      }
      img {
        width: 30px;
        height: 30px;
        border-radius: 50%;
        object-fit: cover;
        overflow: hidden;
      }
      .badge.no-info {
        padding: 0;
      }
      .badge:not(.no-icon):not(.no-info) img {
        margin-left: -6px;
        margin-inline-start: -6px;
        margin-inline-end: initial;
      }
      .badge.no-icon .info {
        padding-right: 4px;
        padding-left: 4px;
        padding-inline-end: 4px;
        padding-inline-start: 4px;
      }
      ${kg}
    `}};oc([Kt({attribute:!1})],Lz.prototype,"hass",void 0),oc([ne()],Lz.prototype,"_config",void 0),oc([ne()],Lz.prototype,"_templateResults",void 0),oc([ne()],Lz.prototype,"_unsubRenderTemplates",void 0),Lz=oc([Bt("mushroom-template-badge")],Lz),At(),FT(),console.info(`%c🍄 Mushroom 🍄 - ${t}`,"color: #ef5350; font-weight: 700;");