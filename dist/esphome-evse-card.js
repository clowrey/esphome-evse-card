/* ESPHome EVSE Card 0.5.0 - https://github.com/clowrey/esphome-evse-card */
var oe=Object.defineProperty;var re=(n,t,e)=>t in n?oe(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var A=(n,t,e)=>re(n,typeof t!="symbol"?t+"":t,e);var st=globalThis,it=st.ShadowRoot&&(st.ShadyCSS===void 0||st.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,mt=Symbol(),It=new WeakMap,q=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==mt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(it&&t===void 0){let s=e!==void 0&&e.length===1;s&&(t=It.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&It.set(e,t))}return t}toString(){return this.cssText}},zt=n=>new q(typeof n=="string"?n:n+"",void 0,mt),E=(n,...t)=>{let e=n.length===1?n[0]:t.reduce((s,i,o)=>s+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+n[o+1],n[0]);return new q(e,n,mt)},Pt=(n,t)=>{if(it)n.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let s=document.createElement("style"),i=st.litNonce;i!==void 0&&s.setAttribute("nonce",i),s.textContent=e.cssText,n.appendChild(s)}},ft=it?n=>n:n=>n instanceof CSSStyleSheet?(t=>{let e="";for(let s of t.cssRules)e+=s.cssText;return zt(e)})(n):n;var{is:ae,defineProperty:ce,getOwnPropertyDescriptor:le,getOwnPropertyNames:de,getOwnPropertySymbols:he,getPrototypeOf:pe}=Object,nt=globalThis,Nt=nt.trustedTypes,ue=Nt?Nt.emptyScript:"",me=nt.reactiveElementPolyfillSupport,K=(n,t)=>n,gt={toAttribute(n,t){switch(t){case Boolean:n=n?ue:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,t){let e=n;switch(t){case Boolean:e=n!==null;break;case Number:e=n===null?null:Number(n);break;case Object:case Array:try{e=JSON.parse(n)}catch{e=null}}return e}},Ot=(n,t)=>!ae(n,t),Wt={attribute:!0,type:String,converter:gt,reflect:!1,useDefault:!1,hasChanged:Ot};Symbol.metadata??=Symbol("metadata"),nt.litPropertyMetadata??=new WeakMap;var z=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=Wt){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let s=Symbol(),i=this.getPropertyDescriptor(t,s,e);i!==void 0&&ce(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){let{get:i,set:o}=le(this.prototype,t)??{get(){return this[e]},set(r){this[e]=r}};return{get:i,set(r){let l=i?.call(this);o?.call(this,r),this.requestUpdate(t,l,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Wt}static _$Ei(){if(this.hasOwnProperty(K("elementProperties")))return;let t=pe(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(K("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(K("properties"))){let e=this.properties,s=[...de(e),...he(e)];for(let i of s)this.createProperty(i,e[i])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[s,i]of e)this.elementProperties.set(s,i)}this._$Eh=new Map;for(let[e,s]of this.elementProperties){let i=this._$Eu(e,s);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let s=new Set(t.flat(1/0).reverse());for(let i of s)e.unshift(ft(i))}else t!==void 0&&e.push(ft(t));return e}static _$Eu(t,e){let s=e.attribute;return s===!1?void 0:typeof s=="string"?s:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Pt(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){let s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(i!==void 0&&s.reflect===!0){let o=(s.converter?.toAttribute!==void 0?s.converter:gt).toAttribute(e,s.type);this._$Em=t,o==null?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(t,e){let s=this.constructor,i=s._$Eh.get(t);if(i!==void 0&&this._$Em!==i){let o=s.getPropertyOptions(i),r=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:gt;this._$Em=i;let l=r.fromAttribute(e,o.type);this[i]=l??this._$Ej?.get(i)??l,this._$Em=null}}requestUpdate(t,e,s,i=!1,o){if(t!==void 0){let r=this.constructor;if(i===!1&&(o=this[t]),s??=r.getPropertyOptions(t),!((s.hasChanged??Ot)(o,e)||s.useDefault&&s.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,s))))return;this.C(t,e,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:o},r){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),o!==!0||r!==void 0)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,o]of this._$Ep)this[i]=o;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[i,o]of s){let{wrapped:r}=o,l=this[i];r!==!0||this._$AL.has(i)||l===void 0||this.C(i,void 0,o,l)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(e)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};z.elementStyles=[],z.shadowRootOptions={mode:"open"},z[K("elementProperties")]=new Map,z[K("finalized")]=new Map,me?.({ReactiveElement:z}),(nt.reactiveElementVersions??=[]).push("2.1.2");var wt=globalThis,Ut=n=>n,ot=wt.trustedTypes,Ft=ot?ot.createPolicy("lit-html",{createHTML:n=>n}):void 0,Vt="$lit$",N=`lit$${Math.random().toFixed(9).slice(2)}$`,jt="?"+N,fe=`<${jt}>`,H=document,X=()=>H.createComment(""),Z=n=>n===null||typeof n!="object"&&typeof n!="function",kt=Array.isArray,ge=n=>kt(n)||typeof n?.[Symbol.iterator]=="function",vt=`[ 	
\f\r]`,Q=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Rt=/-->/g,Ht=/>/g,F=RegExp(`>|${vt}(?:([^\\s"'>=/]+)(${vt}*=${vt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Dt=/'/g,Lt=/"/g,Bt=/^(?:script|style|textarea|title)$/i,St=n=>(t,...e)=>({_$litType$:n,strings:t,values:e}),c=St(1),k=St(2),Oe=St(3),D=Symbol.for("lit-noChange"),v=Symbol.for("lit-nothing"),Tt=new WeakMap,R=H.createTreeWalker(H,129);function qt(n,t){if(!kt(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ft!==void 0?Ft.createHTML(t):t}var ve=(n,t)=>{let e=n.length-1,s=[],i,o=t===2?"<svg>":t===3?"<math>":"",r=Q;for(let l=0;l<e;l++){let a=n[l],d,h,p=-1,f=0;for(;f<a.length&&(r.lastIndex=f,h=r.exec(a),h!==null);)f=r.lastIndex,r===Q?h[1]==="!--"?r=Rt:h[1]!==void 0?r=Ht:h[2]!==void 0?(Bt.test(h[2])&&(i=RegExp("</"+h[2],"g")),r=F):h[3]!==void 0&&(r=F):r===F?h[0]===">"?(r=i??Q,p=-1):h[1]===void 0?p=-2:(p=r.lastIndex-h[2].length,d=h[1],r=h[3]===void 0?F:h[3]==='"'?Lt:Dt):r===Lt||r===Dt?r=F:r===Rt||r===Ht?r=Q:(r=F,i=void 0);let g=r===F&&n[l+1].startsWith("/>")?" ":"";o+=r===Q?a+fe:p>=0?(s.push(d),a.slice(0,p)+Vt+a.slice(p)+N+g):a+N+(p===-2?l:g)}return[qt(n,o+(n[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]},G=class n{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let o=0,r=0,l=t.length-1,a=this.parts,[d,h]=ve(t,e);if(this.el=n.createElement(d,s),R.currentNode=this.el.content,e===2||e===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(i=R.nextNode())!==null&&a.length<l;){if(i.nodeType===1){if(i.hasAttributes())for(let p of i.getAttributeNames())if(p.endsWith(Vt)){let f=h[r++],g=i.getAttribute(p).split(N),$=/([.?@])?(.*)/.exec(f);a.push({type:1,index:o,name:$[2],strings:g,ctor:$[1]==="."?_t:$[1]==="?"?xt:$[1]==="@"?$t:T}),i.removeAttribute(p)}else p.startsWith(N)&&(a.push({type:6,index:o}),i.removeAttribute(p));if(Bt.test(i.tagName)){let p=i.textContent.split(N),f=p.length-1;if(f>0){i.textContent=ot?ot.emptyScript:"";for(let g=0;g<f;g++)i.append(p[g],X()),R.nextNode(),a.push({type:2,index:++o});i.append(p[f],X())}}}else if(i.nodeType===8)if(i.data===jt)a.push({type:2,index:o});else{let p=-1;for(;(p=i.data.indexOf(N,p+1))!==-1;)a.push({type:7,index:o}),p+=N.length-1}o++}}static createElement(t,e){let s=H.createElement("template");return s.innerHTML=t,s}};function L(n,t,e=n,s){if(t===D)return t;let i=s!==void 0?e._$Co?.[s]:e._$Cl,o=Z(t)?void 0:t._$litDirective$;return i?.constructor!==o&&(i?._$AO?.(!1),o===void 0?i=void 0:(i=new o(n),i._$AT(n,e,s)),s!==void 0?(e._$Co??=[])[s]=i:e._$Cl=i),i!==void 0&&(t=L(n,i._$AS(n,t.values),i,s)),t}var bt=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??H).importNode(e,!0);R.currentNode=i;let o=R.nextNode(),r=0,l=0,a=s[0];for(;a!==void 0;){if(r===a.index){let d;a.type===2?d=new J(o,o.nextSibling,this,t):a.type===1?d=new a.ctor(o,a.name,a.strings,this,t):a.type===6&&(d=new yt(o,this,t)),this._$AV.push(d),a=s[++l]}r!==a?.index&&(o=R.nextNode(),r++)}return R.currentNode=H,i}p(t){let e=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}},J=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=v,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=L(this,t,e),Z(t)?t===v||t==null||t===""?(this._$AH!==v&&this._$AR(),this._$AH=v):t!==this._$AH&&t!==D&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):ge(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==v&&Z(this._$AH)?this._$AA.nextSibling.data=t:this.T(H.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:s}=t,i=typeof s=="number"?this._$AC(t):(s.el===void 0&&(s.el=G.createElement(qt(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{let o=new bt(i,this),r=o.u(this.options);o.p(e),this.T(r),this._$AH=o}}_$AC(t){let e=Tt.get(t.strings);return e===void 0&&Tt.set(t.strings,e=new G(t)),e}k(t){kt(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,s,i=0;for(let o of t)i===e.length?e.push(s=new n(this.O(X()),this.O(X()),this,this.options)):s=e[i],s._$AI(o),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let s=Ut(t).nextSibling;Ut(t).remove(),t=s}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},T=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,o){this.type=1,this._$AH=v,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=o,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=v}_$AI(t,e=this,s,i){let o=this.strings,r=!1;if(o===void 0)t=L(this,t,e,0),r=!Z(t)||t!==this._$AH&&t!==D,r&&(this._$AH=t);else{let l=t,a,d;for(t=o[0],a=0;a<o.length-1;a++)d=L(this,l[s+a],e,a),d===D&&(d=this._$AH[a]),r||=!Z(d)||d!==this._$AH[a],d===v?t=v:t!==v&&(t+=(d??"")+o[a+1]),this._$AH[a]=d}r&&!i&&this.j(t)}j(t){t===v?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},_t=class extends T{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===v?void 0:t}},xt=class extends T{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==v)}},$t=class extends T{constructor(t,e,s,i,o){super(t,e,s,i,o),this.type=5}_$AI(t,e=this){if((t=L(this,t,e,0)??v)===D)return;let s=this._$AH,i=t===v&&s!==v||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,o=t!==v&&(s===v||i);i&&this.element.removeEventListener(this.name,this,s),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},yt=class{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){L(this,t)}};var be=wt.litHtmlPolyfillSupport;be?.(G,J),(wt.litHtmlVersions??=[]).push("3.3.3");var Kt=(n,t,e)=>{let s=e?.renderBefore??t,i=s._$litPart$;if(i===void 0){let o=e?.renderBefore??null;s._$litPart$=i=new J(t.insertBefore(X(),o),o,void 0,e??{})}return i._$AI(n),i};var At=globalThis,W=class extends z{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Kt(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return D}};W._$litElement$=!0,W.finalized=!0,At.litElementHydrateSupport?.({LitElement:W});var _e=At.litElementPolyfillSupport;_e?.({LitElement:W});(At.litElementVersions??=[]).push("4.2.2");var C=class extends W{setConfig(t){this._config={prefix:"evse_0",...t}}get prefix(){return this._config.prefix}eid(t){if(t.includes("."))return t;let[e,s]=t.includes(":")?t.split(":"):["sensor",t];return`${e}.${this.prefix}_${s}`}stateObj(t){return this.hass?.states[this.eid(t)]}has(t){return!!this.stateObj(t)}num(t){let e=parseFloat(this.stateObj(t)?.state);return Number.isFinite(e)?e:void 0}str(t){let e=this.stateObj(t)?.state;return e===void 0||e==="unknown"||e==="unavailable"?void 0:e}unit(t){return this.stateObj(t)?.attributes.unit_of_measurement??""}numIn(t,e){return $e(this.num(t),this.unit(t),e)}watched(){return[]}shouldUpdate(t){if(t.size!==1||!t.has("hass"))return!0;let e=t.get("hass");return e?this.watched().some(s=>{let i=this.eid(s);return e.states[i]!==this.hass.states[i]}):!0}moreInfo(t){let e=this.eid(t);this.hass?.states[e]&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}getCardSize(){return 6}};A(C,"properties",{hass:{attribute:!1},_config:{state:!0}});var xe=[{V:1,mV:.001,kV:1e3},{A:1,mA:.001},{W:1,mW:.001,kW:1e3,MW:1e6},{Wh:1,kWh:1e3,MWh:1e6},{s:1,ms:.001,min:60,h:3600}];function $e(n,t,e){if(n===void 0||!Number.isFinite(n))return;let s=(t??"").trim();if(s===""||s===e)return n;let i=xe.find(o=>s in o&&e in o);return i?n*i[s]/i[e]:void 0}function u(n,t,e=1){if(t==null||!Number.isFinite(t))return"\u2013";let s=n?.locale?.language??navigator.language;return t.toLocaleString(s,{minimumFractionDigits:e,maximumFractionDigits:e})}function Et(n,t){return t===void 0?["\u2013","kW"]:Math.abs(t)>=1?[u(n,t,2),"kW"]:[u(n,t*1e3,0),"W"]}function Qt(n){let t=Date.parse(n);if(!Number.isFinite(t))return"";let e=Math.max(0,(Date.now()-t)/1e3);return e<45?"just now":e<3600?`${Math.round(e/60)} min ago`:e<86400?`${Math.round(e/3600)} h ago`:`${Math.round(e/86400)} d ago`}var O=E`
  :host {
    --ev-good: var(--success-color, #43a047);
    --ev-warn: var(--warning-color, #ffa600);
    --ev-bad: var(--error-color, #db4437);
    --ev-info: var(--info-color, #039be5);
    --ev-fast: #ffb74d;
    --ev-car: var(--energy-grid-consumption-color, #488fc2);
    --ev-charge: var(--energy-battery-in-color, #f06292);
    --ev-discharge: var(--energy-battery-out-color, #4db6ac);
    --ev-muted: var(--secondary-text-color);
    --ev-line: var(--divider-color, rgba(127, 127, 127, 0.25));
    --ev-track: rgba(127, 127, 127, 0.18);
    display: block;
  }
  ha-card {
    height: 100%;
    box-sizing: border-box;
    overflow: hidden;
  }
  .label {
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--ev-muted);
  }
  .num {
    font-variant-numeric: tabular-nums;
  }
  .unit {
    font-size: 0.55em;
    color: var(--ev-muted);
    margin-left: 2px;
  }
  .dim {
    color: var(--ev-muted);
  }
  .clickable {
    cursor: pointer;
    border-radius: 8px;
  }
  .clickable:hover {
    background: rgba(127, 127, 127, 0.08);
  }
`;var Xt=new Map;function ye(n,t){return t==="W"?n/1e3:t==="MW"?n*1e3:n}function we(n,t,e){let s=[],i=0,o;for(let r=t-t%3e5;r<e;r+=3e5){let l=Math.min(r+3e5,e),a=0,d=0,h=r;for(;i<n.length&&n[i][0]<l;)Number.isFinite(o)&&n[i][0]>h&&(a+=o*(n[i][0]-h),d+=n[i][0]-h),h=Math.max(h,n[i][0]),o=n[i][1],i++;Number.isFinite(o)&&l>h&&(a+=o*(l-h),d+=l-h),d>0&&s.push([r,a/d])}return s}async function ke(n,t,e,s){let i=n.states[t]?.attributes?.unit_of_measurement,o=await n.callWS({type:"history/history_during_period",start_time:new Date(e).toISOString(),end_time:new Date(s).toISOString(),entity_ids:[t],minimal_response:!0,no_attributes:!0,significant_changes_only:!1}),r=[];for(let a of o?.[t]??[]){let d=parseFloat(a.s),h=(a.lu??a.lc)*1e3;r.push([Math.max(h,e),Number.isFinite(d)?ye(d,i):void 0])}let l=[];for(let[a,d]of r)d===void 0?l.length&&l.push([a,NaN]):l.push([a,d]);return we(l,e,s).filter(([,a])=>Number.isFinite(a))}async function Zt(n,t){let e=t.join(","),s=Xt.get(e);if(s&&Date.now()-s.at<3e5)return s.promise;let i=Date.now(),o=i-24*3600*1e3,r=(async()=>{let l={};try{l=await n.callWS({type:"recorder/statistics_during_period",start_time:new Date(o).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:t,period:"5minute",types:["mean"],units:{power:"kW"}})}catch{l={}}let a={};for(let d of t){let h=(l[d]??[]).filter(g=>Number.isFinite(g.mean)).map(g=>[g.start,g.mean]),p=h.length?h[0][0]:i;if(p-o<=2*3e5){a[d]=h;continue}let f=[];try{f=await ke(n,d,o,p)}catch{f=[]}a[d]=[...f.filter(([g])=>g<p),...h]}return a})();return Xt.set(e,{at:Date.now(),promise:r}),r}var Y={0:{name:"Stopped",short:"Stop",color:"var(--ev-bad)",icon:"mdi:power"},1:{name:"Manual",short:"Manual",color:"var(--ev-info)",icon:"mdi:hand-back-right-outline"},2:{name:"Normal",short:"Normal",color:"var(--ev-good)",icon:"mdi:lightning-bolt"},3:{name:"Fast",short:"Fast",color:"var(--ev-fast)",icon:"mdi:flash"}},Se={Idle:{text:"No vehicle",icon:"mdi:power-plug-off-outline",color:"var(--ev-muted)"},"EV Connected":{text:"Vehicle connected",icon:"mdi:ev-plug-type1",color:"var(--ev-info)"},"EV Charging":{text:"Charging",icon:"mdi:ev-plug-type1",color:"var(--ev-good)"},"EV Vent":{text:"Vent required",icon:"mdi:alert-circle-outline",color:"var(--ev-bad)"},Error:{text:"Pilot error",icon:"mdi:alert-circle-outline",color:"var(--ev-bad)"}},V=6,Mt=.05,tt=class extends C{static getStubConfig(t){let e=Object.keys(t?.states??{}).find(s=>/^sensor\.(\w+)_cp_output_pwm_duty_cycle$/.test(s));return{prefix:e?e.match(/^sensor\.(\w+)_cp_output_pwm_duty_cycle$/)[1]:"evse_0"}}setConfig(t){super.setConfig({show_controls:!0,show_chart:!0,soc_entities:[],...t})}watched(){return["power","current_measured","voltage","daily_energy","daily_cost","daily_percent","cp_state","state_text_sensor_output","event_flag","battery_power_source","ha_battery_power","ha_battery_power_filtered","active_target","ha_inputs_debug","temperature_pcb","number:charger_mode","number:current_setpoint","number:max_current_limit","number:normal_target","number:fast_target","number:charge_control_deadband","number:car_battery_size","select:charge_profile","binary_sensor:ac_relay",...this._config?.soc_entities??[]]}connectedCallback(){super.connectedCallback(),this._timer=setInterval(()=>{this._tick=Date.now(),this._config?.show_chart&&this._loadDay()},60*1e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this._timer)}updated(t){t.has("hass")&&!this._day&&!this._loading&&this.hass&&this._config?.show_chart&&this._loadDay()}async _loadDay(){if(!this.hass)return;this._loading=!0;let t=[this.eid("power"),this.eid("ha_battery_power_filtered")],e=await Zt(this.hass,t);this._day={car:e[t[0]],battery:e[t[1]]},this._loading=!1}_mode(){let t=this.num("number:charger_mode");return t===void 0?void 0:Math.max(0,Math.min(3,Math.round(t)))}_cp(){let t=this.str("cp_state");return t?Se[t]??{text:t,icon:"mdi:help-circle-outline",color:"var(--ev-muted)"}:void 0}_soc(){let t=(this._config.soc_entities??[]).map(e=>parseFloat(this.hass.states[e]?.state)).filter(Number.isFinite);return t.length?Math.min(...t):void 0}_debug(){let t=this.str("ha_inputs_debug")??"",e=s=>{let i=t.match(s);return i?parseFloat(i[1]):void 0};return{cap:e(/cap:(\d+)A/),limit:e(/lim:(\d+)A/),settle:e(/settle:(\d+)s/),interval:e(/int:([\d.]+)s/),minSoc:e(/min:(\d+)/)}}_target(){let t=this._mode(),e=this.numIn("active_target","kW");return e!==void 0?e:t===3?this.numIn("number:fast_target","kW"):this.numIn("number:normal_target","kW")}_deadband(){let t=this.numIn("voltage","V"),e=(t&&t>150?t:230)/1e3;return Math.max(this.numIn("number:charge_control_deadband","kW")??.25,1.5*e)}_deviceName(){let t=this.hass.entities?.[this.eid("power")]?.device_id,e=t&&this.hass.devices?.[t];return e?.name_by_user||e?.name||this.prefix.replace(/_/g,"-").toUpperCase()}_press(t){this.hass.callService("button","press",{entity_id:this.eid(`button:${t}`)})}_stepSetpoint(t){let e=this.num("number:current_setpoint")??V,s=this.num("number:max_current_limit")??40,i=Math.max(V,Math.min(s,Math.round(e)+t));i!==Math.round(e)&&this.hass.callService("number","set_value",{entity_id:this.eid("number:current_setpoint"),value:i})}render(){if(!this.hass||!this._config)return v;if(!this.has("cp_state")&&!this.has("power"))return c`<ha-card><div class="wrap missing">No EVSE entities found for prefix <b>${this.prefix}</b>.</div></ha-card>`;let t=this._mode();return c`
      <ha-card>
        ${this._banners(t)}
        <div class="wrap">
          ${this._header(t)} ${this._flow(t)}
          ${t===2||t===3?this._controller(t):this._manualLine(t)}
          ${this._config.show_controls?this._controls(t):""}
          ${this._footer()}
          ${this._config.show_chart?this._chart():""}
        </div>
      </ha-card>
    `}_banners(t){let e=this.str("state_text_sensor_output")??"",s=this.str("battery_power_source")??"",i=[];if(/LV lockout/i.test(e))i.push({color:"var(--ev-bad)",icon:"mdi:battery-alert-variant-outline",text:e.replace(/^.*?-\s*/,"")||"Low-voltage lockout",key:"state_text_sensor_output"});else if(/Paused/i.test(e)){let o=e.replace(/^.*?Paused\s*-?\s*/i,"");i.push({color:"var(--ev-warn)",icon:"mdi:pause-circle-outline",text:`Paused${o?": "+o:""}`,key:"state_text_sensor_output"})}return(t===2||t===3)&&s.startsWith("none")&&i.push({color:"var(--ev-warn)",icon:"mdi:database-off-outline",text:"No house-battery data: holding the current, never raising it",key:"battery_power_source"}),/Vent|error/i.test(e)&&/Pilot error|Vent/i.test(e)&&i.push({color:"var(--ev-bad)",icon:"mdi:alert-circle-outline",text:e.replace(/^.*?-\s*/,""),key:"cp_state"}),i.map(o=>c`<div class="banner clickable" style="--c:${o.color}" @click=${()=>this.moreInfo(o.key)}>
        <ha-icon icon=${o.icon}></ha-icon><div>${o.text}</div>
      </div>`)}_header(t){let e=t===void 0?void 0:Y[t],s=this._cp(),i=this.str("battery_power_source"),o=this.str("select:charge_profile");return c`
      <div class="header">
        <div class="title">
          <ha-icon icon="mdi:ev-station"></ha-icon>
          <span>${this._config.title??this._deviceName()}</span>
        </div>
        <div class="chips">
          ${e?c`<span class="chip" style="--c:${e.color}" @click=${()=>this.moreInfo("number:charger_mode")}><i></i>${e.name}</span>`:""}
          ${s?c`<span class="chip" style="--c:${s.color}" @click=${()=>this.moreInfo("cp_state")}><ha-icon icon=${s.icon}></ha-icon>${s.text}</span>`:""}
          ${i&&i!=="primary"&&(t===2||t===3)?c`<span class="chip" style="--c:${i.startsWith("none")?"var(--ev-bad)":"var(--ev-warn)"}" @click=${()=>this.moreInfo("battery_power_source")}
                ><ha-icon icon="mdi:source-branch"></ha-icon>${i.startsWith("fallback")?"Fallback input":"No battery input"}</span
              >`:""}
          ${t===0&&o?c`<span class="chip" style="--c:var(--ev-muted)" @click=${()=>this.moreInfo("select:charge_profile")}>Next: ${o}</span>`:""}
        </div>
      </div>
    `}_flow(t){let e=this.numIn("ha_battery_power","kW")??this.numIn("ha_battery_power_filtered","kW"),s=this.numIn("power","kW"),i=this.numIn("current_measured","A"),o=this.numIn("voltage","V"),r=this.num("number:current_setpoint"),l=this._cp(),a=this.str("binary_sensor:ac_relay"),d=this._soc(),h=this.numIn("daily_energy","kWh"),p=this.num("daily_percent"),f=this.num("daily_cost"),g=(this.unit("daily_cost")||"USD").replace("USD","$"),$=this.num("number:car_battery_size"),x=e===void 0?"unknown":e>Mt?"charging":e<-Mt?"discharging":"idle",S={charging:"var(--ev-charge)",discharging:"var(--ev-discharge)"}[x]??"var(--ev-muted)",[y,I]=Et(this.hass,e===void 0?void 0:Math.abs(e)),[w,m]=Et(this.hass,s),_=(s??0)>Mt,M=t!==0&&l&&l.text!=="No vehicle";return c`
      <div class="flow">
        <div class="node clickable" @click=${()=>this.moreInfo("ha_battery_power")}>
          <div class="label">House battery</div>
          <ha-icon class="node-icon" style="color:${S}" icon=${x==="charging"?"mdi:battery-charging":x==="discharging"?"mdi:battery-arrow-up-outline":"mdi:battery-outline"}></ha-icon>
          <div class="big num" style="color:${S}">${y}<span class="unit">${I}</span></div>
          <div class="sub">${{charging:"charging",discharging:"discharging",idle:"idle",unknown:"no data"}[x]}${d!==void 0?c` · ${u(this.hass,d,0)} %`:""}</div>
        </div>
        ${this._connector(_&&x==="discharging"?"fwd":"","var(--ev-discharge)",Math.min(s??0,Math.abs(e??0)))}
        <div class="node evse clickable" @click=${()=>this.moreInfo("number:current_setpoint")}>
          <div class="label">EVSE</div>
          <ha-icon class="node-icon" style="color:${M?"var(--ev-car)":"var(--ev-muted)"}" icon="mdi:ev-station"></ha-icon>
          <div class="big num">${r===void 0?"\u2013":u(this.hass,r,0)}<span class="unit">A</span></div>
          <div class="sub">
            ${M?"offered":"idle"}${i!==void 0?c` · <span class="num">${u(this.hass,i,i<10?1:0)} A</span> drawn`:""}
          </div>
          <div class="sub dim">
            ${o!==void 0?c`<span class="num">${u(this.hass,o,0)} V</span>`:""}${a?c` · relay ${a}`:""}
          </div>
        </div>
        ${this._connector(_?"fwd":"","var(--ev-car)",s??0)}
        <div class="node clickable" @click=${()=>this.moreInfo("power")}>
          <div class="label">Car</div>
          <ha-icon class="node-icon" style="color:${_?"var(--ev-good)":l?.color??"var(--ev-muted)"}" icon=${_?"mdi:car-electric":l&&l.text!=="No vehicle"?"mdi:car-electric-outline":"mdi:car-off"}></ha-icon>
          <div class="big num" style=${_?"":"color:var(--ev-muted)"}>${w}<span class="unit">${m}</span></div>
          <div class="sub">${l?.text??"\u2013"}</div>
          ${h!==void 0?c`<div class="sub dim today" @click=${U=>{U.stopPropagation(),this.moreInfo("daily_energy")}}>
                <span class="num">${u(this.hass,h,1)} kWh</span> today${p!==void 0?c` · <span class="num">${u(this.hass,p,0)} %</span>${$?c` of ${u(this.hass,$,0)} kWh`:""}`:""}${f!==void 0?c` · <span class="num">${g}${u(this.hass,f,2)}</span>`:""}
              </div>`:""}
        </div>
      </div>
    `}_connector(t,e,s){let i=t?Math.max(.6,Math.min(3,3-Math.min(s,8)*.3)):0;return c`
      <div class="link ${t}" style="--c:${e};--t:${i}s">
        <svg viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true">
          ${k`<line class="rail" x1="0" y1="12" x2="100" y2="12"></line>
          ${t?k`<line class="dash" x1="0" y1="12" x2="100" y2="12"></line>`:""}`}
        </svg>
        ${t?c`<ha-icon class="arrow" icon=${t==="fwd"?"mdi:chevron-right":"mdi:chevron-left"}></ha-icon>`:""}
      </div>
    `}_controller(t){let e=this._target(),s=this._deadband(),i=this.numIn("ha_battery_power_filtered","kW")??this.numIn("ha_battery_power","kW"),o=this.num("number:current_setpoint"),r=this.num("number:max_current_limit")??40,l=this._debug(),a=l.cap!==void 0?Math.min(l.cap,r):r,d=Y[t];if(e===void 0)return"";let h=Math.max(5,Math.abs(e)+s+1,Math.abs(i??0)+.5),p=m=>50+Math.max(-h,Math.min(h,m))/h*50,f=p(e-s),g=p(e+s),$=i===void 0?void 0:p(i),x=i===void 0?void 0:i-e,S=this._cp(),y=!S||S.text==="No vehicle",I=x===void 0?"":y?"no vehicle to charge":Math.abs(x)<=s?"in the band":x>0?`${u(this.hass,x-s,2)} kW of room to raise the car`:`${u(this.hass,-x-s,2)} kW over, lowering the car`,w=m=>(Math.max(V,Math.min(40,m))-V)/(40-V)*100;return c`
      <div class="ctl">
        <div class="ctl-head">
          <span class="label">Controller</span>
          <span class="ctl-text" style="color:${d.color}">
            ${d.name} holds the battery at <b class="num">${u(this.hass,e,1)} kW</b>
            <span class="dim">(${e<0?"discharging":"charging"} · band ±${u(this.hass,s,2)} kW)</span>
          </span>
        </div>
        <div class="bar clickable" @click=${()=>this.moreInfo("ha_battery_power_filtered")} title="Filtered house-battery power against the target band">
          <div class="zone" style="left:${Math.min(f,g)}%;width:${Math.abs(g-f)}%;--c:${d.color}"></div>
          <div class="zero"></div>
          <div class="tgt" style="left:${p(e)}%"></div>
          ${$!==void 0?c`<div class="marker" style="left:${$}%"></div>`:""}
        </div>
        <div class="bar-text">
          <span class="dim num">−${u(this.hass,h,0)} kW</span>
          <span class="num mid">${i===void 0?"no battery data":c`<b>${u(this.hass,i,2)} kW</b> · ${I}`}</span>
          <span class="dim num">+${u(this.hass,h,0)} kW</span>
        </div>
        <div class="bar amps clickable" @click=${()=>this.moreInfo("number:current_setpoint")} title="Offered current between 6 A and the limit">
          <div class="zone" style="left:0;width:${w(a)}%;--c:var(--ev-car)"></div>
          ${a<r?c`<div class="tgt cap" style="left:${w(a)}%" title="SOC limit ${a} A"></div>`:""}
          <div class="tgt" style="left:${w(r)}%" title="Max Current Limit ${r} A"></div>
          ${o!==void 0?c`<div class="marker" style="left:${w(o)}%"></div>`:""}
        </div>
        <div class="bar-text">
          <span class="dim num">6 A</span>
          <span class="num mid"><b>${u(this.hass,o,0)} A</b> offered${a<r?c` · SOC cap <b>${a} A</b>`:""}${l.settle?c` · <span class="dim">settle ${l.settle} s</span>`:""}</span>
          <span class="dim num">${u(this.hass,r,0)} A max</span>
        </div>
      </div>
    `}_manualLine(t){let e=this.num("number:current_setpoint"),s=this.num("number:max_current_limit")??40,i=this.str("state_text_sensor_output");return c`
      <div class="ctl">
        <div class="ctl-head">
          <span class="label">Controller</span>
          <span class="ctl-text dim">
            ${t===1?c`Manual: the car is offered <b class="num">${u(this.hass,e,0)} A</b> (limit ${u(this.hass,s,0)} A); the house battery is not watched.`:c`Stopped: the pilot is off. ${i&&i!=="Stopped"?i:""}`}
          </span>
        </div>
      </div>
    `}_controls(t){let e=this.num("number:current_setpoint"),s=this.num("number:max_current_limit")??40,i=t!==0&&e!==void 0,o=(r,l,a)=>c`
      <button class="mode ${a?"active":""}" style="--c:${l.color}" @click=${()=>this._press(r)} title=${l.name}>
        <ha-icon icon=${l.icon}></ha-icon><span>${l.short}</span>
      </button>
    `;return c`
      <div class="controls">
        <div class="modes">${o("stop",Y[0],t===0)} ${o("normal",Y[2],t===2)} ${o("fast",Y[3],t===3)}</div>
        <div class="stepper ${i?"":"off"}">
          <button @click=${()=>this._stepSetpoint(-1)} ?disabled=${!i||e<=V} title="1 A less"><ha-icon icon="mdi:minus"></ha-icon></button>
          <span class="val num clickable" @click=${()=>this.moreInfo("number:current_setpoint")}>${u(this.hass,e,0)}<span class="unit">A</span></span>
          <button @click=${()=>this._stepSetpoint(1)} ?disabled=${!i||e>=s} title="1 A more"><ha-icon icon="mdi:plus"></ha-icon></button>
          <span class="dim max clickable" @click=${()=>this.moreInfo("number:max_current_limit")}>max ${u(this.hass,s,0)} A</span>
        </div>
      </div>
    `}_footer(){let t=this.stateObj("event_flag"),e=this.num("temperature_pcb");if(!t&&e===void 0)return"";let s=t&&t.state!=="unknown"&&t.state!=="unavailable"?t.state:void 0;return c`
      <div class="footer">
        ${s?c`<span class="clickable" @click=${()=>this.moreInfo("event_flag")}><ha-icon icon="mdi:flag-outline"></ha-icon>${s} <span class="dim">· ${Qt(t.last_changed)}</span></span>`:""}
        ${e!==void 0?c`<span class="clickable right" @click=${()=>this.moreInfo("temperature_pcb")}><ha-icon icon="mdi:thermometer"></ha-icon><span class="num">${u(this.hass,e,0)} ${this.unit("temperature_pcb")}</span></span>`:""}
      </div>
    `}_chart(){let t=Date.now(),e=t-24*36e5,s=[...this._day?.car??[]],i=[...this._day?.battery??[]],o=this.numIn("power","kW"),r=this.numIn("ha_battery_power_filtered","kW");o!==void 0&&s.push([t,o]),r!==void 0&&i.push([t,r]);let l=1e3,a=100,d=m=>(m-e)/(t-e)*l,h=Math.max(1,...s.map(([,m])=>Math.abs(m)),...i.map(([,m])=>Math.abs(m))),p=i.some(([,m])=>m<-.05),f=p?a/2:a,g=m=>p?f-m/h*(a/2):a-m/h*a,$=s.length>1?`M${d(s[0][0]).toFixed(1)},${f} L${s.map(([m,_])=>`${d(m).toFixed(1)},${g(Math.max(0,_)).toFixed(1)}`).join(" L")} L${d(s[s.length-1][0]).toFixed(1)},${f}Z`:"",x=i.length>1?"M"+i.map(([m,_])=>`${d(m).toFixed(1)},${g(_).toFixed(1)}`).join(" L"):"",S=[24,18,12,6,0].map(m=>t-m*36e5),y=this._hover,I=(m,_)=>{let M;for(let U of m)(!M||Math.abs(U[0]-_)<Math.abs(M[0]-_))&&(M=U);return M?.[1]},w=m=>new Date(m).toLocaleTimeString(this.hass.locale?.language,{hour:"2-digit",minute:"2-digit"});return c`
      <div class="chart">
        <div class="chart-head">
          <span class="label">Last 24 h</span>
          <span class="legend"><i style="background:var(--ev-car)"></i>Car</span>
          <span class="legend"><i style="background:var(--ev-discharge)"></i>House battery</span>
          <span class="dim num scale">±${u(this.hass,h,1)} kW</span>
        </div>
        <div
          class="plot"
          @mousemove=${m=>{let _=m.currentTarget.getBoundingClientRect();this._hover=Math.max(0,Math.min(1,(m.clientX-_.left)/_.width))}}
          @mouseleave=${()=>this._hover=void 0}
          @click=${()=>this.moreInfo("power")}
        >
          <svg viewBox="0 0 ${l} ${a}" preserveAspectRatio="none">
            ${k`
              <line x1="0" x2=${l} y1=${f} y2=${f} class="zero-line"></line>
              <path d=${$} fill="var(--ev-car)" fill-opacity="0.35"></path>
              <path d=${x} fill="none" stroke="var(--ev-discharge)" stroke-width="2" vector-effect="non-scaling-stroke"></path>
              ${y!==void 0?k`<line x1=${y*l} x2=${y*l} y1="0" y2=${a} class="cursor"></line>`:""}
            `}
          </svg>
          ${this._day?"":c`<div class="loading dim">Loading history…</div>`}
          ${y!==void 0?(()=>{let m=e+y*(t-e);return c`<div class="tip" style="left:${y*100}%;${y>.6?"transform:translateX(-100%)":""}">
                  <div class="dim">${w(m)}</div>
                  <div class="num">Car ${u(this.hass,I(s,m),2)} kW</div>
                  <div class="num">Battery ${u(this.hass,I(i,m),2)} kW</div>
                </div>`})():""}
        </div>
        <div class="ticks">${S.map((m,_)=>c`<span>${_===4?"now":w(m)}</span>`)}</div>
      </div>
    `}getGridOptions(){return{columns:"full",rows:"auto"}}};A(tt,"properties",{...C.properties,_day:{state:!0},_hover:{state:!0},_tick:{state:!0}}),A(tt,"styles",[O,E`
      .wrap {
        padding: 16px 20px 18px;
        container-type: inline-size;
      }
      .missing {
        color: var(--ev-muted);
      }
      .banner {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 10px 20px;
        border-radius: 0;
        background: color-mix(in srgb, var(--c) 18%, transparent);
        border-bottom: 1px solid color-mix(in srgb, var(--c) 45%, transparent);
        font-size: 14px;
      }
      .banner ha-icon {
        color: var(--c);
        flex: none;
      }
      .header {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 8px 16px;
        margin-bottom: 14px;
      }
      .title {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 18px;
        font-weight: 500;
      }
      .title ha-icon {
        --mdc-icon-size: 22px;
        color: var(--state-icon-color, var(--primary-color));
      }
      .chips {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .chip {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 12px 4px 10px;
        border-radius: 16px;
        font-size: 13px;
        font-weight: 500;
        color: var(--c);
        background: color-mix(in srgb, var(--c) 14%, transparent);
        cursor: pointer;
        white-space: nowrap;
      }
      .chip i {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--c);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--c) 25%, transparent);
      }
      .chip ha-icon {
        --mdc-icon-size: 16px;
      }

      /* flow */
      .flow {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(28px, 0.45fr) minmax(0, 1fr) minmax(28px, 0.45fr) minmax(0, 1fr);
        align-items: center;
        gap: 4px;
        margin: 0 -6px;
      }
      .node {
        padding: 6px;
        text-align: center;
        min-width: 0;
      }
      .node-icon {
        --mdc-icon-size: 34px;
        display: block;
        margin: 4px auto 2px;
      }
      .big {
        font-size: 30px;
        font-weight: 400;
        line-height: 1.1;
        letter-spacing: -0.01em;
        font-variant-numeric: tabular-nums;
      }
      .sub {
        font-size: 12.5px;
        margin-top: 2px;
        color: var(--primary-text-color);
      }
      .sub.dim,
      .sub .dim {
        color: var(--ev-muted);
      }
      .today {
        border-radius: 6px;
        padding: 1px 4px;
        margin: 2px -4px 0;
      }
      .today:hover {
        background: rgba(127, 127, 127, 0.12);
      }
      .link {
        position: relative;
        height: 24px;
        align-self: center;
        margin-top: 6px;
      }
      .link svg {
        width: 100%;
        height: 100%;
        display: block;
        overflow: visible;
      }
      .link .rail {
        stroke: var(--ev-track);
        stroke-width: 6;
        vector-effect: non-scaling-stroke;
        stroke-linecap: round;
      }
      .link .dash {
        stroke: var(--c);
        stroke-width: 6;
        stroke-linecap: round;
        vector-effect: non-scaling-stroke;
        stroke-dasharray: 10 14;
        animation: flow var(--t) linear infinite;
      }
      .link.back .dash {
        animation-direction: reverse;
      }
      .link .arrow {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        --mdc-icon-size: 18px;
        color: var(--c);
      }
      .link.fwd .arrow {
        right: -6px;
      }
      .link.back .arrow {
        left: -6px;
      }
      @keyframes flow {
        to {
          stroke-dashoffset: -24;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .link .dash {
          animation: none;
        }
      }
      /* Narrow column: the flow runs top to bottom, one row per node. */
      @container (max-width: 480px) {
        .wrap {
          padding: 14px 14px 16px;
        }
        .flow {
          grid-template-columns: 1fr;
          gap: 0;
          margin: 0 -4px;
        }
        .node {
          display: grid;
          grid-template-columns: 40px minmax(0, 1fr) auto;
          grid-template-rows: auto auto auto;
          column-gap: 10px;
          align-items: center;
          text-align: left;
          padding: 4px 6px;
        }
        .node .label {
          grid-column: 2;
          grid-row: 1;
        }
        .node .node-icon {
          grid-column: 1;
          grid-row: 1 / span 3;
          --mdc-icon-size: 30px;
          margin: 0;
        }
        .node .big {
          grid-column: 3;
          grid-row: 1 / span 2;
          font-size: 26px;
          text-align: right;
        }
        .node .sub {
          grid-column: 2;
          grid-row: 2;
          margin-top: 0;
        }
        .node .sub.dim {
          grid-column: 2 / span 2;
          grid-row: 3;
        }
        .link {
          width: 28px;
          height: 26px;
          margin: -2px 0 -2px 12px;
        }
        .link svg {
          transform: rotate(90deg);
        }
        .link .arrow {
          top: auto;
          left: 50%;
          right: auto;
          bottom: -9px;
          transform: translateX(-50%) rotate(90deg);
        }
        .link.back .arrow {
          bottom: auto;
          top: -9px;
          left: 50%;
        }
      }

      /* controller */
      .ctl {
        margin-top: 16px;
        padding-top: 12px;
        border-top: 1px solid var(--ev-line);
      }
      .ctl-head {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        gap: 4px 12px;
        margin-bottom: 8px;
      }
      .ctl-text {
        font-size: 14px;
      }
      .ctl-text b {
        font-weight: 500;
      }
      .bar {
        position: relative;
        height: 10px;
        border-radius: 5px;
        background: var(--ev-track);
        margin: 8px 0 0;
      }
      .bar.amps {
        margin-top: 12px;
      }
      .bar .zone {
        position: absolute;
        top: 0;
        bottom: 0;
        border-radius: 5px;
        background: color-mix(in srgb, var(--c) 40%, transparent);
      }
      .bar .zero {
        position: absolute;
        left: 50%;
        top: -3px;
        bottom: -3px;
        width: 2px;
        margin-left: -1px;
        background: var(--ev-muted);
        opacity: 0.5;
      }
      .bar .tgt {
        position: absolute;
        top: -4px;
        bottom: -4px;
        width: 2px;
        margin-left: -1px;
        background: var(--primary-text-color);
        opacity: 0.7;
      }
      .bar .tgt.cap {
        background: var(--ev-warn);
        opacity: 1;
      }
      .bar .marker {
        position: absolute;
        top: 50%;
        width: 16px;
        height: 16px;
        margin: -8px 0 0 -8px;
        border-radius: 50%;
        background: var(--primary-text-color);
        border: 3px solid var(--card-background-color, #fff);
        box-sizing: border-box;
        transition: left 0.6s ease;
      }
      .bar-text {
        display: flex;
        justify-content: space-between;
        gap: 12px;
        margin-top: 6px;
        font-size: 12px;
      }
      .bar-text b {
        font-weight: 500;
      }
      .bar-text .mid {
        text-align: center;
      }

      /* controls */
      .controls {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 10px 16px;
        margin-top: 16px;
      }
      .modes {
        display: flex;
        gap: 8px;
      }
      button {
        font: inherit;
        color: inherit;
        border: 0;
        cursor: pointer;
        background: var(--ev-track);
        border-radius: 12px;
      }
      button:disabled {
        opacity: 0.4;
        cursor: default;
      }
      .mode {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
        width: 72px;
        padding: 8px 0 6px;
        font-size: 12px;
        color: var(--ev-muted);
      }
      .mode ha-icon {
        --mdc-icon-size: 24px;
      }
      .mode:hover {
        background: rgba(127, 127, 127, 0.28);
      }
      .mode.active {
        color: var(--c);
        background: color-mix(in srgb, var(--c) 18%, transparent);
        box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--c) 50%, transparent);
      }
      .stepper {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .stepper.off {
        opacity: 0.6;
      }
      .stepper button {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: grid;
        place-items: center;
      }
      .stepper .val {
        min-width: 58px;
        text-align: center;
        font-size: 24px;
        padding: 2px 4px;
      }
      .stepper .max {
        font-size: 12px;
        padding: 2px 6px;
      }

      /* footer */
      .footer {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        gap: 6px 14px;
        margin-top: 14px;
        padding-top: 10px;
        border-top: 1px solid var(--ev-line);
        font-size: 12.5px;
      }
      .footer span.clickable {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 2px 6px;
        margin: 0 -6px;
      }
      .footer ha-icon {
        --mdc-icon-size: 16px;
        color: var(--ev-muted);
      }

      /* chart */
      .chart {
        margin-top: 14px;
      }
      .chart-head {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 6px;
      }
      .legend {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-size: 12px;
        color: var(--ev-muted);
      }
      .legend i {
        width: 10px;
        height: 10px;
        border-radius: 2px;
      }
      .scale {
        margin-left: auto;
        font-size: 12px;
      }
      .plot {
        position: relative;
        cursor: crosshair;
        height: 110px;
        border-left: 1px solid var(--ev-line);
        border-bottom: 1px solid var(--ev-line);
      }
      .plot svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
      }
      .zero-line {
        stroke: var(--ev-line);
        stroke-dasharray: 4 4;
        vector-effect: non-scaling-stroke;
      }
      .cursor {
        stroke: var(--primary-text-color);
        stroke-opacity: 0.5;
        vector-effect: non-scaling-stroke;
      }
      .loading {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        font-size: 13px;
      }
      .tip {
        position: absolute;
        top: 4px;
        margin: 0 8px;
        padding: 6px 10px;
        border-radius: 8px;
        font-size: 12px;
        line-height: 1.5;
        white-space: nowrap;
        pointer-events: none;
        background: var(--card-background-color, #fff);
        border: 1px solid var(--ev-line);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
      }
      .ticks {
        display: flex;
        justify-content: space-between;
        margin-top: 4px;
        font-size: 11px;
        color: var(--ev-muted);
      }
    `]);customElements.get("esphome-evse-card")||customElements.define("esphome-evse-card",tt);var ct=[{key:"stop",mode:0,label:"Stop",icon:"mdi:power",color:"#FF5252"},{key:"normal",mode:2,label:"Normal",icon:"mdi:lightning-bolt",color:"#42D66A"},{key:"fast",mode:3,label:"Fast",icon:"mdi:flash",color:"#FFB74D"}],Gt=[[0,"#2E7D32"],[3.6,"#F9A825"],[7.2,"#EF6C00"],[11,"#C62828"]],Ct={Idle:{text:"No vehicle",icon:"mdi:power-plug-off-outline",color:"var(--ev-muted)"},"EV Connected":{text:"Vehicle connected",icon:"mdi:ev-plug-type1",color:"var(--ev-info)"},"EV Charging":{text:"Charging",icon:"mdi:ev-plug-type1",color:"var(--ev-good)"},"EV Vent":{text:"Vent required",icon:"mdi:alert-circle-outline",color:"var(--ev-bad)"},Error:{text:"Pilot error",icon:"mdi:alert-circle-outline",color:"var(--ev-bad)"}},Ae=100,Ee=100,Jt=86,Yt=67,j=135,rt=270;function te(n,t){let e=t*Math.PI/180;return[Ae+n*Math.cos(e),Ee+n*Math.sin(e)]}function at(n,t,e){let s=e>=t,i=Math.abs(e-t);if(i<.01)return"";let[o,r]=te(n,t),[l,a]=te(n,e);return`M${o.toFixed(2)} ${r.toFixed(2)} A${n} ${n} 0 ${i>180?1:0} ${s?1:0} ${l.toFixed(2)} ${a.toFixed(2)}`}var B=class extends C{static getStubConfig(t){let e=Object.keys(t?.states??{}).find(s=>/^sensor\.(\w+)_cp_output_pwm_duty_cycle$/.test(s));return{prefix:e?e.match(/^sensor\.(\w+)_cp_output_pwm_duty_cycle$/)[1]:"evse_0"}}setConfig(t){super.setConfig({show_status:!0,show_vehicle:!0,show_buttons:!0,power_max_kw:11,battery_max_kw:10,...t})}watched(){return["power","daily_energy","daily_cost","daily_percent","state_text_sensor_output","cp_state","ha_battery_power","ha_battery_power_filtered","number:charger_mode"]}_press(t){this.hass.callService("button","press",{entity_id:this.eid(`button:${t}`)})}render(){if(!this.hass||!this._config)return v;if(!this.has("power")&&!this.has("number:charger_mode"))return c`<ha-card><div class="wrap dim">No EVSE entities found for prefix <b>${this.prefix}</b>.</div></ha-card>`;let t=Math.round(this.num("number:charger_mode")??-1),e=this.str("state_text_sensor_output"),s=this.str("cp_state"),i=s?Ct[s]??{text:s,icon:"mdi:help-circle-outline",color:"var(--ev-muted)"}:void 0;return c`
      <ha-card>
        <div class="wrap">
          ${this._config.title?c`<div class="title">${this._config.title}</div>`:""}
          ${this._config.show_status&&e?c`<div class="status clickable" @click=${()=>this.moreInfo("state_text_sensor_output")}>${e}</div>`:""}
          ${this._config.show_vehicle&&i?c`<div class="vehicle">
                <span class="chip clickable" style="--c:${i.color}" @click=${()=>this.moreInfo("cp_state")}>
                  <ha-icon icon=${i.icon}></ha-icon>${i.text}
                </span>
              </div>`:""}
          ${this._config.show_buttons?c`<div class="modes">
                ${ct.map(o=>c`<button class=${t===o.mode?"active":""} style="--c:${o.color}" @click=${()=>this._press(o.key)} title=${o.label}>
                    <ha-icon icon=${o.icon}></ha-icon><span>${o.label}</span>
                  </button>`)}
              </div>`:""}
          ${this._gauge()}
        </div>
      </ha-card>
    `}_gauge(){let t=Math.max(0,this.numIn("power","kW")??0),e=this.has("power"),s=this.numIn("ha_battery_power","kW")??this.numIn("ha_battery_power_filtered","kW"),i=this.numIn("daily_energy","kWh"),o=this.num("daily_cost"),r=this.num("daily_percent"),l=(this.unit("daily_cost")||"USD").replace("USD","$"),a=this._config.power_max_kw,d=this._config.battery_max_kw,h=j+rt*Math.min(1,t/a),p=Gt.reduce((x,[S,y])=>t>=S?y:x,Gt[0][1]),f=s===void 0?0:Math.max(-1,Math.min(1,s/d)),g=270+rt/2*f,$=(s??0)>0?"#31FF00":"#FF1E1E";return c`
      <div class="gauge">
        <svg viewBox="0 0 200 200" role="img" aria-label="Charger power ${u(this.hass,t,2)} kW">
          ${k`
            <path class="track" d=${at(Jt,j,j+rt)} stroke-width="13"></path>
            <path class="track inner" d=${at(Yt,j,j+rt)} stroke-width="8"></path>
            ${t>.005?k`<path class="value" d=${at(Jt,j,h)} stroke=${p} stroke-width="13"></path>`:""}
            ${Math.abs(f)>.002?k`<path class="value" d=${at(Yt,270,g)} stroke=${$} stroke-width="8"></path>`:""}
            <line x1="100" y1="27" x2="100" y2="39" class="zero"></line>
          `}
        </svg>
        <div class="inside">
          <div class="net clickable" @click=${()=>this.moreInfo("ha_battery_power")}>
            <div class="label">Net</div>
            <div class="net-val num">${s===void 0?"\u2013":u(this.hass,s,2)} <span class="small">kW</span></div>
          </div>
          <div class="power clickable" @click=${()=>this.moreInfo("power")}>
            <span class="num">${e?u(this.hass,t,2):"\u2013"}</span><span class="pu">kW</span>
          </div>
          <div class="today clickable" @click=${()=>this.moreInfo("daily_energy")}>
            <div class="label">Added today</div>
            <div class="row num"><span>${u(this.hass,i,2)}</span><span class="u">kWh</span></div>
            ${o!==void 0?c`<div class="row num"><span>${u(this.hass,o,2)}</span><span class="u">${l}</span></div>`:""}
            ${r!==void 0?c`<div class="row num"><span>${u(this.hass,r,1)}</span><span class="u">%</span></div>`:""}
          </div>
        </div>
      </div>
    `}getCardSize(){return 5}};A(B,"styles",[O,E`
      .wrap {
        padding: 14px 16px 16px;
        container-type: inline-size;
      }
      .title {
        font-size: 16px;
        font-weight: 500;
        text-align: center;
        margin-bottom: 6px;
      }
      .status {
        text-align: center;
        font-size: clamp(0.95rem, 4cqw, 1.3rem);
        font-weight: 700;
        line-height: 1.2;
        padding: 10px 8px 6px;
        margin: 0 -4px 4px;
        overflow-wrap: anywhere;
      }
      .vehicle {
        display: flex;
        justify-content: center;
        margin-bottom: 10px;
      }
      .chip {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 3px 12px 3px 9px;
        border-radius: 16px;
        font-size: 13px;
        font-weight: 500;
        color: var(--c);
        background: color-mix(in srgb, var(--c) 14%, transparent);
        white-space: nowrap;
      }
      .chip ha-icon {
        --mdc-icon-size: 16px;
      }
      .modes {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 8px;
        margin-bottom: 8px;
      }
      button {
        font: inherit;
        color: var(--primary-text-color);
        border: 0;
        cursor: pointer;
        border-radius: 12px;
        background: rgb(45, 45, 45);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        padding: 12px 0 10px;
        font-size: 13px;
        transition: background 0.2s ease;
      }
      button ha-icon {
        --mdc-icon-size: 28px;
        color: #cfcfcf;
      }
      button:hover {
        background: rgb(62, 62, 62);
      }
      button.active {
        background: var(--c);
        color: #111;
      }
      button.active ha-icon {
        color: #111;
      }
      .gauge {
        position: relative;
        width: min(100%, 330px);
        margin: 0 auto;
        aspect-ratio: 1;
        container-type: inline-size;
      }
      .gauge svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
      }
      .track {
        fill: none;
        stroke: var(--ev-track);
        stroke-linecap: butt;
      }
      .track.inner {
        stroke: rgba(127, 127, 127, 0.1);
      }
      .value {
        fill: none;
        stroke-linecap: butt;
        transition: d 0.6s ease;
      }
      .zero {
        stroke: var(--ev-muted);
        stroke-width: 1.5;
        opacity: 0.6;
      }
      .inside {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 1.5cqw;
        text-align: center;
        /* inside the inner ring (radius 67/100): start below its top edge, run into the open bottom */
        padding: 23% 20% 5%;
        box-sizing: border-box;
      }
      .inside .clickable {
        padding: 1cqw 3cqw;
      }
      .inside .label {
        font-size: 4cqw;
        letter-spacing: 0.1em;
      }
      .net-val {
        font-size: 6.5cqw;
        color: var(--primary-text-color);
      }
      .net-val .small {
        font-size: 0.6em;
        color: var(--ev-muted);
      }
      .power {
        display: flex;
        align-items: baseline;
        gap: 2cqw;
        font-size: 18cqw;
        font-weight: 500;
        line-height: 1;
        letter-spacing: -0.02em;
      }
      .power .pu {
        font-size: 0.35em;
        color: var(--ev-muted);
      }
      .today .row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 2cqw;
        font-size: 6.5cqw;
        line-height: 1.3;
      }
      .today .row span:first-child {
        text-align: right;
      }
      .today .row .u {
        text-align: left;
        color: var(--ev-muted);
      }
    `]);customElements.get("esphome-evse-simple-card")||customElements.define("esphome-evse-simple-card",B);var b={ev:"#26a69a",red:"#db4437",green:"#43a047",amber:"#ffa600",muted:"var(--secondary-text-color)"};function et(n,t,e,{ticks:s=[],cls:i=""}={}){let o=n===void 0||!(t>0)?0:Math.max(0,Math.min(1,n/t));return c`<div class="track" style="--c:${e}">
    ${o>.004?c`<div class="fill ${i}" style="width:max(14px, ${(o*100).toFixed(2)}%);background-color:${e}"></div>`:""}
    ${s.filter(r=>r>0&&r<t).map(r=>c`<i class="tick" style="left:${(r/t*100).toFixed(2)}%"></i>`)}
  </div>`}function lt(n){let t=n>=0?b.green:b.red;return c`<div class="track cbar">
    <i class="half l"></i><i class="half r"></i>
    ${Math.abs(n)>.002?c`<div class="fill sq" style="left:${(50+Math.min(0,n)*50).toFixed(2)}%;width:${(Math.abs(n)*50).toFixed(2)}%;min-width:3px;background:${t}"></div>`:""}
    <i class="zero"></i>
  </div>`}function dt(n,t){let e=Math.max(0,Math.min(1,(n??0)/100))*13;return c`<svg class="ico" viewBox="0 0 22 14" width="22" height="14">${k`
    <rect x="1" y="1.5" width="17" height="11" rx="2.5" fill="none" stroke=${t} stroke-width="1.6"></rect>
    <rect x="18.5" y="4.5" width="2.5" height="5" rx="1" fill=${t}></rect>
    <rect x="3" y="3.5" width=${e.toFixed(1)} height="7" rx="1.2" fill=${t}></rect>`}</svg>`}function ee(n){return c`<svg class="ico" viewBox="0 0 22 14" width="22" height="14">${k`
    <path d="M2.5 12.5 A8.5 8.5 0 0 1 19.5 12.5" fill="none" stroke=${n} stroke-width="1.8" stroke-linecap="round"></path>
    <path d="M11 12.5 L16.2 6.2" stroke=${n} stroke-width="2" stroke-linecap="round"></path>
    <circle cx="11" cy="12.5" r="1.8" fill=${n}></circle>`}</svg>`}function se(n,t){let e=n==="idle"?"var(--secondary-text-color)":n==="fault"?b.amber:t;return c`<svg class="ico car ${n}" viewBox="0 0 30 18" width="30" height="18">${k`
    <path class="body" d="M2.5 12.2 V9.6 Q2.5 8.1 4 7.7 L8.2 6.8 L11.4 3.6 Q12.2 2.8 13.4 2.8 H19.2 Q20.4 2.8 21.1 3.7 L23.8 6.8 L26.2 7.5 Q27.5 7.9 27.5 9.4 V12.2 Q27.5 13.2 26.5 13.2 H3.5 Q2.5 13.2 2.5 12.2 Z"
      fill=${e} stroke=${e} stroke-width="1.5" stroke-linejoin="round"></path>
    <circle cx="8.3" cy="13.4" r="2.6" class="wheel" stroke=${e} stroke-width="1.5"></circle>
    <circle cx="21.7" cy="13.4" r="2.6" class="wheel" stroke=${e} stroke-width="1.5"></circle>
    <path class="bolt" d="M16.6 4.2 L13.2 9.2 H15.6 L14.4 12.4 L18.2 7.2 H15.7 Z" fill=${e}></path>`}</svg>`}var ht=E`
  ha-card {
    padding: 8px;
  }
  .box {
    background: color-mix(in srgb, var(--secondary-background-color, #222) 55%, transparent);
    border: 1px solid var(--divider-color, #444);
    border-radius: 12px;
    overflow: hidden;
  }
  .clickable {
    border-radius: 0;
  }
  .sec + .sec,
  .sec + .foot {
    border-top: 1px solid color-mix(in srgb, var(--divider-color, #444) 60%, transparent);
  }
  .sec {
    padding: 10px 16px 10px 14px;
  }
  .name {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 8px;
    white-space: nowrap;
    overflow: hidden;
  }
  /* every row's drawing gets the same box, so the names line up */
  .ico {
    flex: none;
    display: block;
    width: 30px;
    height: 18px;
  }
  .sub {
    color: var(--secondary-text-color);
    font-size: 13px;
    font-weight: 400;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .barrow {
    display: flex;
    align-items: center;
    gap: 12px;
    height: 26px;
  }
  .track {
    position: relative;
    flex: 1;
    height: 14px;
    border-radius: 7px;
    background: color-mix(in srgb, var(--c) 20%, transparent);
    overflow: hidden;
  }
  .fill {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    border-radius: 7px;
    transition: width 0.8s ease, left 0.8s ease;
  }
  .fill.sq {
    border-radius: 0;
  }
  .tick {
    position: absolute;
    top: -1px;
    bottom: -1px;
    width: 2.5px;
    margin-left: -1.25px;
    background: var(--card-background-color, #1c1c1c);
  }
  .cbar {
    background: none;
  }
  .cbar .half {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 50%;
    opacity: 0.2;
  }
  .cbar .half.l {
    left: 0;
    background: #db4437;
  }
  .cbar .half.r {
    right: 0;
    background: #43a047;
  }
  .zero {
    position: absolute;
    left: 50%;
    top: 0;
    bottom: 0;
    width: 2px;
    margin-left: -1px;
    background: var(--primary-text-color);
    opacity: 0.7;
  }
  .val {
    min-width: 66px;
    text-align: right;
    font-size: 20px;
    font-weight: 700;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  }
  .u {
    font-size: 13px;
    font-weight: 400;
    color: var(--secondary-text-color);
  }
  .foot {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 12px 16px 13px 14px;
  }
  .foot .total {
    font-size: 17px;
    font-weight: 600;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  }
  .foot .note {
    font-size: 13px;
    color: var(--secondary-text-color);
    white-space: nowrap;
  }
  /* the car: body glows and the bolt pulses while charging */
  .car .body {
    fill-opacity: 0.14;
  }
  .car .wheel {
    fill: var(--card-background-color, #1c1c1c);
  }
  .car .bolt {
    opacity: 0;
  }
  .car.connected .bolt {
    opacity: 0.55;
  }
  .car.charging .body {
    animation: carglow 2s ease-in-out infinite;
  }
  .car.charging .bolt {
    animation: boltpulse 1s ease-in-out infinite;
  }
  @keyframes carglow {
    50% {
      fill-opacity: 0.38;
    }
  }
  @keyframes boltpulse {
    0%,
    100% {
      opacity: 0.35;
    }
    50% {
      opacity: 1;
    }
  }
`;var Me=6;function ie(n){return/Paused|Offline/i.test(n)?b.amber:/Stopped|Waiting/i.test(n)?b.muted:b.ev}var pt=class extends B{setConfig(t){super.setConfig({show_battery:!1,power_max_kw:10,...t})}watched(){return[...super.watched(),"limit","number:current_setpoint","input_number:offered_current","number:max_current_limit"]}_ampsKey(){return this.has("number:current_setpoint")?"number:current_setpoint":"input_number:offered_current"}render(){if(!this.hass||!this._config)return v;if(!this.has("power")&&!this.has("number:charger_mode"))return c`<ha-card><div class="box" style="padding:14px">No EVSE entities found for prefix <b>${this.prefix}</b>.</div></ha-card>`;let t=this._config,e=Math.round(this.num("number:charger_mode")??-1),s=ct.find(P=>P.mode===e)?.label,i=this.str("state_text_sensor_output")??"",o=this.str("cp_state"),r=o?Ct[o]??{text:o}:void 0,l=Math.max(0,this.numIn("power","kW")??0),a=this.has("power"),d=o==="EV Charging"||l>=.05,h=d?"charging":o==="EV Connected"?"connected":/Error|Vent/.test(o??"")?"fault":"idle",p=e===0||/Paused|Stopped|offline/i.test(i),f=this.num(this._ampsKey()),g=t.amps_max??this.num("number:max_current_limit")??32,$=this.numIn("daily_energy","kWh"),x=this.num("daily_cost"),S=this.num("daily_percent"),y=(this.unit("daily_cost")||"USD").replace("USD","$"),I=x===void 0?"":y==="$"?`$${u(this.hass,x,2)}`:`${u(this.hass,x,2)} ${y}`,w=this.stateObj("limit"),m=this.str("limit"),_=w?.attributes.label??(m?.includes(": ")?m.split(": ")[0]:"Status"),M=w?.attributes.reason??(m?.includes(": ")?m.split(": ").slice(1).join(": "):m??i),U=w?.attributes.detail??"",ne=[t.show_vehicle&&r?r.text:"",s&&e!==0?s:e===0?"Stopped":""].filter(Boolean).join(" \xB7 ");return c`
      <ha-card>
        <div class="box">
          <div class="sec clickable" @click=${()=>this.moreInfo("power")}>
            <div class="name">${se(h,b.ev)}<span>${t.title??"Car charger"}</span><span class="sub">${ne}</span></div>
            <div class="barrow" @click=${P=>{P.stopPropagation(),this.moreInfo(this._ampsKey())}}>
              ${et(p?void 0:f,g,b.ev,{ticks:[Me]})}
              <span class="val num" style="color:${p?b.muted:b.ev}">${p||f===void 0?"Off":u(this.hass,f,0)}${p||f===void 0?"":c`<span class="u"> A</span>`}</span>
            </div>
            <div class="barrow">
              ${et(l,t.power_max_kw,b.ev,{cls:d&&l>=.05?"chev":""})}
              <span class="val num" style="color:${b.ev}">${a?u(this.hass,l,1):"\u2013"}<span class="u"> kW</span></span>
            </div>
          </div>

          ${M||m?c`<div class="sec clickable limit" @click=${()=>this.moreInfo(m?"limit":"state_text_sensor_output")}>
                <div class="name">${ee(ie(_))}<span>${_}</span>
                  <span class="reason" style="color:${ie(_)}">${M}</span></div>
                ${U?c`<div class="detail">${U}</div>`:""}
              </div>`:""}

          ${t.show_battery?this._batteryRow():""}

          ${t.show_buttons?c`<div class="sec modes">
                ${ct.map(P=>c`<button class=${e===P.mode?"active":""} style="--c:${P.color}" @click=${()=>this._press(P.key)}>${P.label}</button>`)}
              </div>`:""}

          <div class="foot clickable" @click=${()=>this.moreInfo("daily_energy")}>
            <span class="total">${u(this.hass,$,2)} kWh${I?c`<span class="cost"> · ${I}</span>`:""}</span>
            <span class="note">added today${S!==void 0?` \xB7 ${u(this.hass,S,1)} %`:""}</span>
          </div>
        </div>
      </ha-card>
    `}_batteryRow(){let t=this.numIn("ha_battery_power","kW")??this.numIn("ha_battery_power_filtered","kW"),e=t===void 0?0:Math.max(-1,Math.min(1,t/this._config.battery_max_kw)),s=t===void 0||Math.abs(t)<.05?b.muted:t>0?b.green:b.red,i=t===void 0||Math.abs(t)<.05?"idle":t>0?"charging":"discharging";return c`<div class="sec clickable" @click=${()=>this.moreInfo("ha_battery_power")}>
      <div class="name">${dt(100,b.green)}<span>House battery</span><span class="sub">${i}</span></div>
      <div class="barrow">
        ${lt(e)}
        <span class="val num" style="color:${s}">${t===void 0?"\u2013":u(this.hass,Math.abs(t),1)}<span class="u"> kW</span></span>
      </div>
    </div>`}getCardSize(){return 5}};A(pt,"styles",[O,ht,E`
      /* moving chevrons on the kW bar while the car draws power, like the Home battery bars */
      .chev {
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='14'%3E%3Cpath d='M6 3 L10 7 L6 11' fill='none' stroke='white' stroke-opacity='.75' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
        background-repeat: repeat-x;
        animation: chevright 1s linear infinite;
      }
      @keyframes chevright {
        from {
          background-position: 0 0;
        }
        to {
          background-position: 16px 0;
        }
      }
      .limit .name {
        margin-bottom: 0;
      }
      .reason {
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .detail {
        font-size: 13px;
        color: var(--secondary-text-color);
        line-height: 1.35;
        margin-top: 3px;
      }
      .foot .cost {
        color: var(--primary-text-color);
      }
      .modes {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
        padding: 12px 16px 12px 14px;
      }
      /* outlined pills like the Home page's flow labels: the active mode filled in its colour */
      button {
        font: inherit;
        font-size: 16px;
        font-weight: 700;
        color: var(--secondary-text-color);
        background: var(--card-background-color, #1c1c1c);
        border: 2px solid var(--divider-color, #444);
        border-radius: 18px;
        height: 36px;
        cursor: pointer;
        transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
      }
      button:hover {
        border-color: var(--c);
        color: var(--c);
      }
      button.active {
        background: var(--c);
        border-color: var(--c);
        color: #111;
      }
    `]);customElements.get("esphome-evse-bars-card")||customElements.define("esphome-evse-bars-card",pt);var Ce=n=>n===void 0?b.green:n<25?b.red:n<30?b.amber:b.green,ut=class extends C{static getStubConfig(){return{prefix:"evse_0"}}setConfig(t){super.setConfig({title:"House battery",battery_max_kw:10,...t})}watched(){return[this._powerKey(),...this._config.soc_entity?[this._config.soc_entity]:[]]}_powerKey(){return this._config.entity??"ha_battery_power"}render(){if(!this.hass||!this._config)return v;let t=this._config,e=this._powerKey();if(!this.has(e))return c`<ha-card><div class="box" style="padding:14px">No battery power sensor <b>${this.eid(e)}</b>.</div></ha-card>`;let s=this.numIn(e,"kW"),i=s===void 0?0:Math.max(-1,Math.min(1,s/t.battery_max_kw)),o=s===void 0||Math.abs(s)<.05?b.muted:s>0?b.green:b.red,r=s===void 0?"":Math.abs(s)<.05?"idle":s>0?"charging":"discharging",l=t.soc_entity?parseFloat(this.hass.states[t.soc_entity]?.state):NaN,a=Number.isFinite(l)?l:void 0,d=Ce(a);return c`
      <ha-card>
        <div class="box">
          <div class="sec clickable" @click=${()=>this.moreInfo(e)}>
            <div class="name">${dt(a??100,d)}<span>${t.title}</span>
              <span class="sub">${[r,t.subtitle].filter(Boolean).join(" \xB7 ")}</span></div>
            ${a!==void 0?c`<div class="barrow" @click=${h=>{h.stopPropagation(),this.moreInfo(t.soc_entity)}}>
                  ${et(a,100,d)}
                  <span class="val num" style="color:${d}">${u(this.hass,a,0)}<span class="u"> %</span></span>
                </div>`:""}
            <div class="barrow">
              ${lt(i)}
              <span class="val num" style="color:${o}">${s===void 0?"\u2013":u(this.hass,Math.abs(s),1)}<span class="u"> kW</span></span>
            </div>
          </div>
        </div>
      </ha-card>
    `}getCardSize(){return 2}};A(ut,"styles",[O,ht]);customElements.get("esphome-evse-battery-card")||customElements.define("esphome-evse-battery-card",ut);window.customCards??=[];window.customCards.push({type:"esphome-evse-card",name:"ESPHome EVSE Card (Advanced)",description:"Power flow, charge controller, controls and 24 h history for the ESPHome EVSE.",preview:!0,documentationURL:"https://github.com/clowrey/esphome-evse-card"},{type:"esphome-evse-simple-card",name:"ESPHome EVSE Card (Simple)",description:"Status, Stop / Normal / Fast and the power gauge for the ESPHome EVSE.",preview:!0,documentationURL:"https://github.com/clowrey/esphome-evse-card"},{type:"esphome-evse-bars-card",name:"ESPHome EVSE Card (Bars)",description:"One EVSE as a compact tile: charger bar, what limits the current, today's cost and kWh, Stop / Normal / Fast.",preview:!0,documentationURL:"https://github.com/clowrey/esphome-evse-card"},{type:"esphome-evse-battery-card",name:"ESPHome EVSE House Battery",description:"The house battery the EVSE controllers steer by, as a centre-zero bar, for above several EVSE cards.",preview:!0,documentationURL:"https://github.com/clowrey/esphome-evse-card"});console.info("%c ESPHOME-EVSE-CARD %c 0.5.0 ","color: white; background: #ef6c00","");
