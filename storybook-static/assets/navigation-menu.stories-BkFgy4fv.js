import{P as i,F as e}from"./iframe-BDz24H4m.js";import{r as sn,R as cn}from"./index-aFKaVgUN.js";import{c as y,u as _e}from"./index-B2vjtv8R.js";import{c as Le,u as $}from"./index-cB7CKKJ6.js";import{u as ln}from"./index-BFDnKnvI.js";import{P as Z}from"./index-BvGHiryW.js";import{u as Pe}from"./index-BaxtJhVv.js";import{c as Se}from"./index-BDbrz7lu.js";import{D as un}from"./index-DwRPqxNB.js";import{u as dn}from"./index-GqBJ5SN_.js";import{u as Q}from"./index-BCiTUjQu.js";import{u as F}from"./index-BtZ9HLFn.js";import{R as gn}from"./index-udHyxuuB.js";import{c as mn}from"./index-DQHfBcw3.js";import{a as P}from"./utils-DclmTqRz.js";import{m as ie,e as fn,s as vn,f as pn}from"./motion-DWBjWrEX.js";import{C as xn}from"./chevron-down-DuSNexnx.js";import"./preload-helper-C1FmrZbK.js";import"./createLucideIcon-C_Ro6Ey0.js";function hn(n,t=[]){let r=[];function a(s,c){const u=i.createContext(c),l=r.length;r=[...r,c];const f=g=>{var C;const{scope:N,children:w,...v}=g,p=((C=N==null?void 0:N[n])==null?void 0:C[l])||u,M=i.useMemo(()=>v,Object.values(v));return e.jsx(p.Provider,{value:M,children:w})};f.displayName=s+"Provider";function d(g,N){var p;const w=((p=N==null?void 0:N[n])==null?void 0:p[l])||u,v=i.useContext(w);if(v)return v;if(c!==void 0)return c;throw new Error(`\`${g}\` must be used within \`${s}\``)}return[f,d]}const o=()=>{const s=r.map(c=>i.createContext(c));return function(u){const l=(u==null?void 0:u[n])||s;return i.useMemo(()=>({[`__scope${n}`]:{...u,[n]:l}}),[u,l])}};return o.scopeName=n,[a,Nn(o,...t)]}function Nn(...n){const t=n[0];if(n.length===1)return t;const r=()=>{const a=n.map(o=>({useScope:o(),scopeName:o.scopeName}));return function(s){const c=a.reduce((u,{useScope:l,scopeName:f})=>{const g=l(s)[`__scope${f}`];return{...u,...g}},{});return i.useMemo(()=>({[`__scope${t.scopeName}`]:c}),[c])}};return r.scopeName=t.scopeName,r}function bn(n){const t=Mn(n),r=i.forwardRef((a,o)=>{const{children:s,...c}=a,u=i.Children.toArray(s),l=u.find(Cn);if(l){const f=l.props.children,d=u.map(g=>g===l?i.Children.count(f)>1?i.Children.only(null):i.isValidElement(f)?f.props.children:null:g);return e.jsx(t,{...c,ref:o,children:i.isValidElement(f)?i.cloneElement(f,void 0,d):null})}return e.jsx(t,{...c,ref:o,children:s})});return r.displayName=`${n}.Slot`,r}function Mn(n){const t=i.forwardRef((r,a)=>{const{children:o,...s}=r;if(i.isValidElement(o)){const c=yn(o),u=jn(s,o.props);return o.type!==i.Fragment&&(u.ref=a?Le(a,c):c),i.cloneElement(o,u)}return i.Children.count(o)>1?i.Children.only(null):null});return t.displayName=`${n}.SlotClone`,t}var wn=Symbol("radix.slottable");function Cn(n){return i.isValidElement(n)&&typeof n.type=="function"&&"__radixId"in n.type&&n.type.__radixId===wn}function jn(n,t){const r={...t};for(const a in t){const o=n[a],s=t[a];/^on[A-Z]/.test(a)?o&&s?r[a]=(...u)=>{const l=s(...u);return o(...u),l}:o&&(r[a]=o):a==="style"?r[a]={...o,...s}:a==="className"&&(r[a]=[o,s].filter(Boolean).join(" "))}return{...n,...r}}function yn(n){var a,o;let t=(a=Object.getOwnPropertyDescriptor(n.props,"ref"))==null?void 0:a.get,r=t&&"isReactWarning"in t&&t.isReactWarning;return r?n.ref:(t=(o=Object.getOwnPropertyDescriptor(n,"ref"))==null?void 0:o.get,r=t&&"isReactWarning"in t&&t.isReactWarning,r?n.props.ref:n.props.ref||n.ref)}var In=["a","button","div","form","h2","h3","img","input","label","li","nav","ol","p","select","span","svg","ul"],E=In.reduce((n,t)=>{const r=bn(`Primitive.${t}`),a=i.forwardRef((o,s)=>{const{asChild:c,...u}=o,l=c?r:t;return typeof window<"u"&&(window[Symbol.for("radix-ui")]=!0),e.jsx(l,{...u,ref:s})});return a.displayName=`Primitive.${t}`,{...n,[t]:a}},{});function me(n,t){n&&sn.flushSync(()=>n.dispatchEvent(t))}var V="NavigationMenu",[se,De,kn]=Se(V),[ee,Rn,En]=Se(V),[ce]=hn(V,[kn,En]),[Tn,R]=ce(V),[_n,Ln]=ce(V),Ae=i.forwardRef((n,t)=>{const{__scopeNavigationMenu:r,value:a,onValueChange:o,defaultValue:s,delayDuration:c=200,skipDelayDuration:u=300,orientation:l="horizontal",dir:f,...d}=n,[g,N]=i.useState(null),w=$(t,b=>N(b)),v=ln(f),p=i.useRef(0),M=i.useRef(0),C=i.useRef(0),[_,x]=i.useState(!0),[h,m]=_e({prop:a,onChange:b=>{const O=b!=="",J=u>0;O?(window.clearTimeout(C.current),J&&x(!1)):(window.clearTimeout(C.current),C.current=window.setTimeout(()=>x(!0),u)),o==null||o(b)},defaultProp:s??"",caller:V}),j=i.useCallback(()=>{window.clearTimeout(M.current),M.current=window.setTimeout(()=>m(""),150)},[m]),k=i.useCallback(b=>{window.clearTimeout(M.current),m(b)},[m]),L=i.useCallback(b=>{h===b?window.clearTimeout(M.current):p.current=window.setTimeout(()=>{window.clearTimeout(M.current),m(b)},c)},[h,m,c]);return i.useEffect(()=>()=>{window.clearTimeout(p.current),window.clearTimeout(M.current),window.clearTimeout(C.current)},[]),e.jsx(Oe,{scope:r,isRootMenu:!0,value:h,dir:v,orientation:l,rootNavigationMenu:g,onTriggerEnter:b=>{window.clearTimeout(p.current),_?L(b):k(b)},onTriggerLeave:()=>{window.clearTimeout(p.current),j()},onContentEnter:()=>window.clearTimeout(M.current),onContentLeave:j,onItemSelect:b=>{m(O=>O===b?"":b)},onItemDismiss:()=>m(""),children:e.jsx(E.nav,{"aria-label":"Main","data-orientation":l,dir:v,...d,ref:w})})});Ae.displayName=V;var ne="NavigationMenuSub",Pn=i.forwardRef((n,t)=>{const{__scopeNavigationMenu:r,value:a,onValueChange:o,defaultValue:s,orientation:c="horizontal",...u}=n,l=R(ne,r),[f,d]=_e({prop:a,onChange:o,defaultProp:s??"",caller:ne});return e.jsx(Oe,{scope:r,isRootMenu:!1,value:f,dir:l.dir,orientation:c,rootNavigationMenu:l.rootNavigationMenu,onTriggerEnter:g=>d(g),onItemSelect:g=>d(g),onItemDismiss:()=>d(""),children:e.jsx(E.div,{"data-orientation":c,...u,ref:t})})});Pn.displayName=ne;var Oe=n=>{const{scope:t,isRootMenu:r,rootNavigationMenu:a,dir:o,orientation:s,children:c,value:u,onItemSelect:l,onItemDismiss:f,onTriggerEnter:d,onTriggerLeave:g,onContentEnter:N,onContentLeave:w}=n,[v,p]=i.useState(null),[M,C]=i.useState(new Map),[_,x]=i.useState(null);return e.jsx(Tn,{scope:t,isRootMenu:r,rootNavigationMenu:a,value:u,previousValue:dn(u),baseId:Pe(),dir:o,orientation:s,viewport:v,onViewportChange:p,indicatorTrack:_,onIndicatorTrackChange:x,onTriggerEnter:F(d),onTriggerLeave:F(g),onContentEnter:F(N),onContentLeave:F(w),onItemSelect:F(l),onItemDismiss:F(f),onViewportContentChange:i.useCallback((h,m)=>{C(j=>(j.set(h,m),new Map(j)))},[]),onViewportContentRemove:i.useCallback(h=>{C(m=>m.has(h)?(m.delete(h),new Map(m)):m)},[]),children:e.jsx(se.Provider,{scope:t,children:e.jsx(_n,{scope:t,items:M,children:c})})})},Fe="NavigationMenuList",Ve=i.forwardRef((n,t)=>{const{__scopeNavigationMenu:r,...a}=n,o=R(Fe,r),s=e.jsx(E.ul,{"data-orientation":o.orientation,...a,ref:t});return e.jsx(E.div,{style:{position:"relative"},ref:o.onIndicatorTrackChange,children:e.jsx(se.Slot,{scope:r,children:o.isRootMenu?e.jsx(Ye,{asChild:!0,children:s}):s})})});Ve.displayName=Fe;var Ke="NavigationMenuItem",[Sn,Ge]=ce(Ke),$e=i.forwardRef((n,t)=>{const{__scopeNavigationMenu:r,value:a,...o}=n,s=Pe(),c=a||s||"LEGACY_REACT_AUTO_VALUE",u=i.useRef(null),l=i.useRef(null),f=i.useRef(null),d=i.useRef(()=>{}),g=i.useRef(!1),N=i.useCallback((v="start")=>{if(u.current){d.current();const p=oe(u.current);p.length&&de(v==="start"?p:p.reverse())}},[]),w=i.useCallback(()=>{if(u.current){const v=oe(u.current);v.length&&(d.current=Gn(v))}},[]);return e.jsx(Sn,{scope:r,value:c,triggerRef:l,contentRef:u,focusProxyRef:f,wasEscapeCloseRef:g,onEntryKeyDown:N,onFocusProxyEnter:N,onRootContentClose:w,onContentFocusOutside:w,children:e.jsx(E.li,{...o,ref:t})})});$e.displayName=Ke;var te="NavigationMenuTrigger",Ue=i.forwardRef((n,t)=>{const{__scopeNavigationMenu:r,disabled:a,...o}=n,s=R(te,n.__scopeNavigationMenu),c=Ge(te,n.__scopeNavigationMenu),u=i.useRef(null),l=$(u,c.triggerRef,t),f=Ze(s.baseId,c.value),d=Je(s.baseId,c.value),g=i.useRef(!1),N=i.useRef(!1),w=c.value===s.value;return e.jsxs(e.Fragment,{children:[e.jsx(se.ItemSlot,{scope:r,value:c.value,children:e.jsx(Xe,{asChild:!0,children:e.jsx(E.button,{id:f,disabled:a,"data-disabled":a?"":void 0,"data-state":ge(w),"aria-expanded":w,"aria-controls":d,...o,ref:l,onPointerEnter:y(n.onPointerEnter,()=>{N.current=!1,c.wasEscapeCloseRef.current=!1}),onPointerMove:y(n.onPointerMove,Y(()=>{a||N.current||c.wasEscapeCloseRef.current||g.current||(s.onTriggerEnter(c.value),g.current=!0)})),onPointerLeave:y(n.onPointerLeave,Y(()=>{a||(s.onTriggerLeave(),g.current=!1)})),onClick:y(n.onClick,()=>{s.onItemSelect(c.value),N.current=w}),onKeyDown:y(n.onKeyDown,v=>{const M={horizontal:"ArrowDown",vertical:s.dir==="rtl"?"ArrowLeft":"ArrowRight"}[s.orientation];w&&v.key===M&&(c.onEntryKeyDown(),v.preventDefault())})})})}),w&&e.jsxs(e.Fragment,{children:[e.jsx(gn,{"aria-hidden":!0,tabIndex:0,ref:c.focusProxyRef,onFocus:v=>{const p=c.contentRef.current,M=v.relatedTarget,C=M===u.current,_=p==null?void 0:p.contains(M);(C||!_)&&c.onFocusProxyEnter(C?"start":"end")}}),s.viewport&&e.jsx("span",{"aria-owns":d})]})]})});Ue.displayName=te;var Dn="NavigationMenuLink",fe="navigationMenu.linkSelect",He=i.forwardRef((n,t)=>{const{__scopeNavigationMenu:r,active:a,onSelect:o,...s}=n;return e.jsx(Xe,{asChild:!0,children:e.jsx(E.a,{"data-active":a?"":void 0,"aria-current":a?"page":void 0,...s,ref:t,onClick:y(n.onClick,c=>{const u=c.target,l=new CustomEvent(fe,{bubbles:!0,cancelable:!0});if(u.addEventListener(fe,f=>o==null?void 0:o(f),{once:!0}),me(u,l),!l.defaultPrevented&&!c.metaKey){const f=new CustomEvent(q,{bubbles:!0,cancelable:!0});me(u,f)}},{checkForDefaultPrevented:!1})})})});He.displayName=Dn;var le="NavigationMenuIndicator",ze=i.forwardRef((n,t)=>{const{forceMount:r,...a}=n,o=R(le,n.__scopeNavigationMenu),s=!!o.value;return o.indicatorTrack?cn.createPortal(e.jsx(Z,{present:r||s,children:e.jsx(An,{...a,ref:t})}),o.indicatorTrack):null});ze.displayName=le;var An=i.forwardRef((n,t)=>{const{__scopeNavigationMenu:r,...a}=n,o=R(le,r),s=De(r),[c,u]=i.useState(null),[l,f]=i.useState(null),d=o.orientation==="horizontal",g=!!o.value;i.useEffect(()=>{var p;const v=(p=s().find(M=>M.value===o.value))==null?void 0:p.ref.current;v&&u(v)},[s,o.value]);const N=()=>{c&&f({size:d?c.offsetWidth:c.offsetHeight,offset:d?c.offsetLeft:c.offsetTop})};return re(c,N),re(o.indicatorTrack,N),l?e.jsx(E.div,{"aria-hidden":!0,"data-state":g?"visible":"hidden","data-orientation":o.orientation,...a,ref:t,style:{position:"absolute",...d?{left:0,width:l.size+"px",transform:`translateX(${l.offset}px)`}:{top:0,height:l.size+"px",transform:`translateY(${l.offset}px)`},...a.style}}):null}),G="NavigationMenuContent",Be=i.forwardRef((n,t)=>{const{forceMount:r,...a}=n,o=R(G,n.__scopeNavigationMenu),s=Ge(G,n.__scopeNavigationMenu),c=$(s.contentRef,t),u=s.value===o.value,l={value:s.value,triggerRef:s.triggerRef,focusProxyRef:s.focusProxyRef,wasEscapeCloseRef:s.wasEscapeCloseRef,onContentFocusOutside:s.onContentFocusOutside,onRootContentClose:s.onRootContentClose,...a};return o.viewport?e.jsx(On,{forceMount:r,...l,ref:c}):e.jsx(Z,{present:r||u,children:e.jsx(We,{"data-state":ge(u),...l,ref:c,onPointerEnter:y(n.onPointerEnter,o.onContentEnter),onPointerLeave:y(n.onPointerLeave,Y(o.onContentLeave)),style:{pointerEvents:!u&&o.isRootMenu?"none":void 0,...l.style}})})});Be.displayName=G;var On=i.forwardRef((n,t)=>{const r=R(G,n.__scopeNavigationMenu),{onViewportContentChange:a,onViewportContentRemove:o}=r;return Q(()=>{a(n.value,{ref:t,...n})},[n,t,a]),Q(()=>()=>o(n.value),[n.value,o]),null}),q="navigationMenu.rootContentDismiss",We=i.forwardRef((n,t)=>{const{__scopeNavigationMenu:r,value:a,triggerRef:o,focusProxyRef:s,wasEscapeCloseRef:c,onRootContentClose:u,onContentFocusOutside:l,...f}=n,d=R(G,r),g=i.useRef(null),N=$(g,t),w=Ze(d.baseId,a),v=Je(d.baseId,a),p=De(r),M=i.useRef(null),{onItemDismiss:C}=d;i.useEffect(()=>{const x=g.current;if(d.isRootMenu&&x){const h=()=>{var m;C(),u(),x.contains(document.activeElement)&&((m=o.current)==null||m.focus())};return x.addEventListener(q,h),()=>x.removeEventListener(q,h)}},[d.isRootMenu,n.value,o,C,u]);const _=i.useMemo(()=>{const h=p().map(O=>O.value);d.dir==="rtl"&&h.reverse();const m=h.indexOf(d.value),j=h.indexOf(d.previousValue),k=a===d.value,L=j===h.indexOf(a);if(!k&&!L)return M.current;const b=(()=>{if(m!==j){if(k&&j!==-1)return m>j?"from-end":"from-start";if(L&&m!==-1)return m>j?"to-start":"to-end"}return null})();return M.current=b,b},[d.previousValue,d.value,d.dir,p,a]);return e.jsx(Ye,{asChild:!0,children:e.jsx(un,{id:v,"aria-labelledby":w,"data-motion":_,"data-orientation":d.orientation,...f,ref:N,disableOutsidePointerEvents:!1,onDismiss:()=>{var h;const x=new Event(q,{bubbles:!0,cancelable:!0});(h=g.current)==null||h.dispatchEvent(x)},onFocusOutside:y(n.onFocusOutside,x=>{var m;l();const h=x.target;(m=d.rootNavigationMenu)!=null&&m.contains(h)&&x.preventDefault()}),onPointerDownOutside:y(n.onPointerDownOutside,x=>{var k;const h=x.target,m=p().some(L=>{var b;return(b=L.ref.current)==null?void 0:b.contains(h)}),j=d.isRootMenu&&((k=d.viewport)==null?void 0:k.contains(h));(m||j||!d.isRootMenu)&&x.preventDefault()}),onKeyDown:y(n.onKeyDown,x=>{var j;const h=x.altKey||x.ctrlKey||x.metaKey;if(x.key==="Tab"&&!h){const k=oe(x.currentTarget),L=document.activeElement,b=k.findIndex(an=>an===L),J=x.shiftKey?k.slice(0,b).reverse():k.slice(b+1,k.length);de(J)?x.preventDefault():(j=s.current)==null||j.focus()}}),onEscapeKeyDown:y(n.onEscapeKeyDown,x=>{c.current=!0})})})}),ue="NavigationMenuViewport",qe=i.forwardRef((n,t)=>{const{forceMount:r,...a}=n,s=!!R(ue,n.__scopeNavigationMenu).value;return e.jsx(Z,{present:r||s,children:e.jsx(Fn,{...a,ref:t})})});qe.displayName=ue;var Fn=i.forwardRef((n,t)=>{const{__scopeNavigationMenu:r,children:a,...o}=n,s=R(ue,r),c=$(t,s.onViewportChange),u=Ln(G,n.__scopeNavigationMenu),[l,f]=i.useState(null),[d,g]=i.useState(null),N=l?(l==null?void 0:l.width)+"px":void 0,w=l?(l==null?void 0:l.height)+"px":void 0,v=!!s.value,p=v?s.value:s.previousValue;return re(d,()=>{d&&f({width:d.offsetWidth,height:d.offsetHeight})}),e.jsx(E.div,{"data-state":ge(v),"data-orientation":s.orientation,...o,ref:c,style:{pointerEvents:!v&&s.isRootMenu?"none":void 0,"--radix-navigation-menu-viewport-width":N,"--radix-navigation-menu-viewport-height":w,...o.style},onPointerEnter:y(n.onPointerEnter,s.onContentEnter),onPointerLeave:y(n.onPointerLeave,Y(s.onContentLeave)),children:Array.from(u.items).map(([C,{ref:_,forceMount:x,...h}])=>{const m=p===C;return e.jsx(Z,{present:x||m,children:e.jsx(We,{...h,ref:Le(_,j=>{m&&j&&g(j)})})},C)})})}),Vn="FocusGroup",Ye=i.forwardRef((n,t)=>{const{__scopeNavigationMenu:r,...a}=n,o=R(Vn,r);return e.jsx(ee.Provider,{scope:r,children:e.jsx(ee.Slot,{scope:r,children:e.jsx(E.div,{dir:o.dir,...a,ref:t})})})}),ve=["ArrowRight","ArrowLeft","ArrowUp","ArrowDown"],Kn="FocusGroupItem",Xe=i.forwardRef((n,t)=>{const{__scopeNavigationMenu:r,...a}=n,o=Rn(r),s=R(Kn,r);return e.jsx(ee.ItemSlot,{scope:r,children:e.jsx(E.button,{...a,ref:t,onKeyDown:y(n.onKeyDown,c=>{if(["Home","End",...ve].includes(c.key)){let l=o().map(g=>g.ref.current);if([s.dir==="rtl"?"ArrowRight":"ArrowLeft","ArrowUp","End"].includes(c.key)&&l.reverse(),ve.includes(c.key)){const g=l.indexOf(c.currentTarget);l=l.slice(g+1)}setTimeout(()=>de(l)),c.preventDefault()}})})})});function oe(n){const t=[],r=document.createTreeWalker(n,NodeFilter.SHOW_ELEMENT,{acceptNode:a=>{const o=a.tagName==="INPUT"&&a.type==="hidden";return a.disabled||a.hidden||o?NodeFilter.FILTER_SKIP:a.tabIndex>=0?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}});for(;r.nextNode();)t.push(r.currentNode);return t}function de(n){const t=document.activeElement;return n.some(r=>r===t?!0:(r.focus(),document.activeElement!==t))}function Gn(n){return n.forEach(t=>{t.dataset.tabindex=t.getAttribute("tabindex")||"",t.setAttribute("tabindex","-1")}),()=>{n.forEach(t=>{const r=t.dataset.tabindex;t.setAttribute("tabindex",r)})}}function re(n,t){const r=F(t);Q(()=>{let a=0;if(n){const o=new ResizeObserver(()=>{cancelAnimationFrame(a),a=window.requestAnimationFrame(r)});return o.observe(n),()=>{window.cancelAnimationFrame(a),o.unobserve(n)}}},[n,r])}function ge(n){return n?"open":"closed"}function Ze(n,t){return`${n}-trigger-${t}`}function Je(n,t){return`${n}-content-${t}`}function Y(n){return t=>t.pointerType==="mouse"?n(t):void 0}var ae=Ae,Qe=Ve,$n=$e,en=Ue,Un=He,nn=ze,tn=Be,on=qe;const A=i.forwardRef(({className:n,children:t,glass:r,...a},o)=>r?e.jsx("div",{className:P("backdrop-blur-md bg-white/10 dark:bg-black/20 border border-white/20 dark:border-white/10 rounded-lg",n),children:e.jsxs(ae,{ref:o,className:"p-1",...a,children:[t,e.jsx(X,{})]})}):e.jsxs(ae,{ref:o,className:P("relative z-10 flex max-w-max flex-1 items-center justify-center",n),...a,children:[t,e.jsx(X,{})]}));A.displayName=ae.displayName;const K=i.forwardRef(({className:n,...t},r)=>e.jsx(Qe,{ref:r,className:P("group flex flex-1 list-none items-center justify-center space-x-1",n),...t}));K.displayName=Qe.displayName;const T=$n,Hn=mn("group inline-flex h-10 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50",{variants:{variant:{default:"bg-background",glass:"backdrop-blur-md bg-white/10 dark:bg-black/20 border border-white/20 dark:border-white/10",transparent:"bg-transparent"}},defaultVariants:{variant:"default"}}),S=i.forwardRef(({className:n,variant:t,glass:r,children:a,...o},s)=>{const c=r?"glass":t;return e.jsxs(en,{ref:s,className:P(Hn({variant:c}),"group",n),...o,children:[a," ",e.jsx(xn,{className:"relative top-[1px] ml-1 h-3 w-3 transition duration-200 group-data-[state=open]:rotate-180","aria-hidden":"true"})]})});S.displayName=en.displayName;const D=i.forwardRef(({className:n,children:t,...r},a)=>e.jsx(tn,{asChild:!0,ref:a,...r,children:e.jsx(ie.div,{className:P("left-0 top-0 w-full md:absolute md:w-auto",n),variants:fn.fromStart,initial:"hidden",animate:"visible",children:t})}));D.displayName=tn.displayName;const I=Un,X=i.forwardRef(({className:n,children:t,...r},a)=>e.jsx("div",{className:P("absolute left-0 top-full flex justify-center"),children:e.jsx(on,{asChild:!0,ref:a,...r,children:e.jsx(ie.div,{className:P("origin-top-center relative mt-1.5 h-[var(--radix-navigation-menu-viewport-height)] w-full overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-lg md:w-[var(--radix-navigation-menu-viewport-width)] glass-panel",n),variants:vn,initial:"hidden",animate:"visible",children:t})})}));X.displayName=on.displayName;const rn=i.forwardRef(({className:n,children:t,...r},a)=>e.jsx(nn,{asChild:!0,ref:a,...r,children:e.jsxs(ie.div,{className:P("top-full z-[1] flex h-1.5 items-end justify-center overflow-hidden",n),variants:pn,initial:"hidden",animate:"visible",children:[e.jsx("div",{className:"relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm bg-border shadow-md"}),t]})}));rn.displayName=nn.displayName;A.__docgenInfo={description:"",methods:[],props:{glass:{required:!1,tsType:{name:"boolean"},description:""}}};K.__docgenInfo={description:"",methods:[]};D.__docgenInfo={description:"",methods:[]};S.__docgenInfo={description:"",methods:[],props:{glass:{required:!1,tsType:{name:"boolean"},description:""}}};rn.__docgenInfo={description:"",methods:[]};X.__docgenInfo={description:"",methods:[]};const ut={title:"UI/NavigationMenu",component:A,parameters:{layout:"centered"},tags:["autodocs"]},U={render:()=>e.jsx(A,{children:e.jsxs(K,{children:[e.jsxs(T,{children:[e.jsx(S,{children:"Getting started"}),e.jsx(D,{children:e.jsxs("ul",{className:"grid gap-3 p-6 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]",children:[e.jsx("li",{className:"row-span-3",children:e.jsx(I,{asChild:!0,children:e.jsxs("a",{className:"flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md",href:"/",children:[e.jsx("div",{className:"mb-2 mt-4 text-lg font-medium",children:"Glass UI"}),e.jsx("p",{className:"text-sm leading-tight text-muted-foreground",children:"Beautiful glassmorphism components for your React applications."})]})})}),e.jsx("li",{children:e.jsx(I,{asChild:!0,children:e.jsxs("a",{className:"block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",href:"/docs",children:[e.jsx("div",{className:"text-sm font-medium leading-none",children:"Introduction"}),e.jsx("p",{className:"line-clamp-2 text-sm leading-snug text-muted-foreground",children:"Learn about Glass UI components and how to use them."})]})})}),e.jsx("li",{children:e.jsx(I,{asChild:!0,children:e.jsxs("a",{className:"block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",href:"/docs/installation",children:[e.jsx("div",{className:"text-sm font-medium leading-none",children:"Installation"}),e.jsx("p",{className:"line-clamp-2 text-sm leading-snug text-muted-foreground",children:"How to install and configure Glass UI in your project."})]})})})]})})]}),e.jsxs(T,{children:[e.jsx(S,{children:"Components"}),e.jsx(D,{children:e.jsx("ul",{className:"grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]",children:[{title:"Button",description:"Interactive button component"},{title:"Card",description:"Container for content"},{title:"Input",description:"Form input field"},{title:"Dialog",description:"Modal dialog window"}].map(n=>e.jsx("li",{children:e.jsx(I,{asChild:!0,children:e.jsxs("a",{className:"block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",href:`/docs/components/${n.title.toLowerCase()}`,children:[e.jsx("div",{className:"text-sm font-medium leading-none",children:n.title}),e.jsx("p",{className:"line-clamp-2 text-sm leading-snug text-muted-foreground",children:n.description})]})})},n.title))})})]}),e.jsx(T,{children:e.jsx(I,{className:"block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",href:"/docs",children:"Documentation"})})]})})},H={render:()=>e.jsx(A,{children:e.jsxs(K,{children:[e.jsx(T,{children:e.jsx(I,{className:"block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",href:"/",children:"Home"})}),e.jsx(T,{children:e.jsx(I,{className:"block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",href:"/about",children:"About"})}),e.jsx(T,{children:e.jsx(I,{className:"block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",href:"/contact",children:"Contact"})})]})})},z={render:()=>e.jsx(A,{children:e.jsx(K,{children:e.jsxs(T,{children:[e.jsx(S,{children:"Menu"}),e.jsx(D,{children:e.jsxs("ul",{className:"grid gap-3 p-6 w-[300px]",children:[e.jsx("li",{children:e.jsx(I,{asChild:!0,children:e.jsx("a",{className:"block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",href:"/",children:e.jsx("div",{className:"text-sm font-medium leading-none",children:"Home"})})})}),e.jsx("li",{children:e.jsx(I,{asChild:!0,children:e.jsx("a",{className:"block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",href:"/about",children:e.jsx("div",{className:"text-sm font-medium leading-none",children:"About"})})})})]})})]})})}),parameters:{backgrounds:{default:"dark"}}},B={render:()=>e.jsx(A,{glass:!0,children:e.jsxs(K,{children:[e.jsxs(T,{children:[e.jsx(S,{variant:"glass",children:"Products"}),e.jsx(D,{children:e.jsxs("ul",{className:"grid gap-3 p-6 w-[400px]",children:[e.jsx("li",{children:e.jsx(I,{asChild:!0,children:e.jsxs("a",{className:"block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",href:"/",children:[e.jsx("div",{className:"text-sm font-medium leading-none",children:"Analytics"}),e.jsx("p",{className:"line-clamp-2 text-sm leading-snug text-muted-foreground",children:"Real-time insights into your business metrics."})]})})}),e.jsx("li",{children:e.jsx(I,{asChild:!0,children:e.jsxs("a",{className:"block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",href:"/",children:[e.jsx("div",{className:"text-sm font-medium leading-none",children:"Commerce"}),e.jsx("p",{className:"line-clamp-2 text-sm leading-snug text-muted-foreground",children:"Sell online with a full-featured storefront."})]})})})]})})]}),e.jsxs(T,{children:[e.jsx(S,{variant:"glass",children:"Pricing"}),e.jsx(D,{children:e.jsx("ul",{className:"grid w-[300px] gap-3 p-4",children:e.jsx("li",{children:e.jsx(I,{asChild:!0,children:e.jsxs("a",{className:"block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",href:"/",children:[e.jsx("div",{className:"text-sm font-medium leading-none",children:"Starter"}),e.jsx("p",{className:"line-clamp-2 text-sm leading-snug text-muted-foreground",children:"Free forever. No credit card required."})]})})})})})]})]})}),parameters:{backgrounds:{default:"gradient"}}},W={render:()=>e.jsx(A,{glass:!0,children:e.jsx(K,{children:e.jsxs(T,{children:[e.jsx(S,{variant:"glass",children:"Menu"}),e.jsx(D,{children:e.jsxs("ul",{className:"grid gap-3 p-6 w-[300px]",children:[e.jsx("li",{children:e.jsx(I,{asChild:!0,children:e.jsx("a",{className:"block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",href:"/",children:e.jsx("div",{className:"text-sm font-medium leading-none",children:"Dashboard"})})})}),e.jsx("li",{children:e.jsx(I,{asChild:!0,children:e.jsx("a",{className:"block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",href:"/",children:e.jsx("div",{className:"text-sm font-medium leading-none",children:"Settings"})})})})]})})]})})}),parameters:{backgrounds:{default:"dark"}}};var pe,xe,he;U.parameters={...U.parameters,docs:{...(pe=U.parameters)==null?void 0:pe.docs,source:{originalSource:`{
  render: () => <NavigationMenu>\r
      <NavigationMenuList>\r
        <NavigationMenuItem>\r
          <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>\r
          <NavigationMenuContent>\r
            <ul className="grid gap-3 p-6 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">\r
              <li className="row-span-3">\r
                <NavigationMenuLink asChild>\r
                  <a className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md" href="/">\r
                    <div className="mb-2 mt-4 text-lg font-medium">\r
                      Glass UI\r
                    </div>\r
                    <p className="text-sm leading-tight text-muted-foreground">\r
                      Beautiful glassmorphism components for your React applications.\r
                    </p>\r
                  </a>\r
                </NavigationMenuLink>\r
              </li>\r
              <li>\r
                <NavigationMenuLink asChild>\r
                  <a className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground" href="/docs">\r
                    <div className="text-sm font-medium leading-none">Introduction</div>\r
                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">\r
                      Learn about Glass UI components and how to use them.\r
                    </p>\r
                  </a>\r
                </NavigationMenuLink>\r
              </li>\r
              <li>\r
                <NavigationMenuLink asChild>\r
                  <a className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground" href="/docs/installation">\r
                    <div className="text-sm font-medium leading-none">Installation</div>\r
                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">\r
                      How to install and configure Glass UI in your project.\r
                    </p>\r
                  </a>\r
                </NavigationMenuLink>\r
              </li>\r
            </ul>\r
          </NavigationMenuContent>\r
        </NavigationMenuItem>\r
        <NavigationMenuItem>\r
          <NavigationMenuTrigger>Components</NavigationMenuTrigger>\r
          <NavigationMenuContent>\r
            <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">\r
              {[{
              title: "Button",
              description: "Interactive button component"
            }, {
              title: "Card",
              description: "Container for content"
            }, {
              title: "Input",
              description: "Form input field"
            }, {
              title: "Dialog",
              description: "Modal dialog window"
            }].map(component => <li key={component.title}>\r
                  <NavigationMenuLink asChild>\r
                    <a className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground" href={\`/docs/components/\${component.title.toLowerCase()}\`}>\r
                      <div className="text-sm font-medium leading-none">{component.title}</div>\r
                      <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">\r
                        {component.description}\r
                      </p>\r
                    </a>\r
                  </NavigationMenuLink>\r
                </li>)}\r
            </ul>\r
          </NavigationMenuContent>\r
        </NavigationMenuItem>\r
        <NavigationMenuItem>\r
          <NavigationMenuLink className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground" href="/docs">\r
            Documentation\r
          </NavigationMenuLink>\r
        </NavigationMenuItem>\r
      </NavigationMenuList>\r
    </NavigationMenu>
}`,...(he=(xe=U.parameters)==null?void 0:xe.docs)==null?void 0:he.source}}};var Ne,be,Me;H.parameters={...H.parameters,docs:{...(Ne=H.parameters)==null?void 0:Ne.docs,source:{originalSource:`{
  render: () => <NavigationMenu>\r
      <NavigationMenuList>\r
        <NavigationMenuItem>\r
          <NavigationMenuLink className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground" href="/">\r
            Home\r
          </NavigationMenuLink>\r
        </NavigationMenuItem>\r
        <NavigationMenuItem>\r
          <NavigationMenuLink className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground" href="/about">\r
            About\r
          </NavigationMenuLink>\r
        </NavigationMenuItem>\r
        <NavigationMenuItem>\r
          <NavigationMenuLink className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground" href="/contact">\r
            Contact\r
          </NavigationMenuLink>\r
        </NavigationMenuItem>\r
      </NavigationMenuList>\r
    </NavigationMenu>
}`,...(Me=(be=H.parameters)==null?void 0:be.docs)==null?void 0:Me.source}}};var we,Ce,je;z.parameters={...z.parameters,docs:{...(we=z.parameters)==null?void 0:we.docs,source:{originalSource:`{
  render: () => <NavigationMenu>\r
      <NavigationMenuList>\r
        <NavigationMenuItem>\r
          <NavigationMenuTrigger>Menu</NavigationMenuTrigger>\r
          <NavigationMenuContent>\r
            <ul className="grid gap-3 p-6 w-[300px]">\r
              <li>\r
                <NavigationMenuLink asChild>\r
                  <a className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground" href="/">\r
                    <div className="text-sm font-medium leading-none">Home</div>\r
                  </a>\r
                </NavigationMenuLink>\r
              </li>\r
              <li>\r
                <NavigationMenuLink asChild>\r
                  <a className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground" href="/about">\r
                    <div className="text-sm font-medium leading-none">About</div>\r
                  </a>\r
                </NavigationMenuLink>\r
              </li>\r
            </ul>\r
          </NavigationMenuContent>\r
        </NavigationMenuItem>\r
      </NavigationMenuList>\r
    </NavigationMenu>,
  parameters: {
    backgrounds: {
      default: 'dark'
    }
  }
}`,...(je=(Ce=z.parameters)==null?void 0:Ce.docs)==null?void 0:je.source}}};var ye,Ie,ke;B.parameters={...B.parameters,docs:{...(ye=B.parameters)==null?void 0:ye.docs,source:{originalSource:`{
  render: () => <NavigationMenu glass>\r
      <NavigationMenuList>\r
        <NavigationMenuItem>\r
          <NavigationMenuTrigger variant="glass">Products</NavigationMenuTrigger>\r
          <NavigationMenuContent>\r
            <ul className="grid gap-3 p-6 w-[400px]">\r
              <li>\r
                <NavigationMenuLink asChild>\r
                  <a className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground" href="/">\r
                    <div className="text-sm font-medium leading-none">Analytics</div>\r
                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">\r
                      Real-time insights into your business metrics.\r
                    </p>\r
                  </a>\r
                </NavigationMenuLink>\r
              </li>\r
              <li>\r
                <NavigationMenuLink asChild>\r
                  <a className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground" href="/">\r
                    <div className="text-sm font-medium leading-none">Commerce</div>\r
                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">\r
                      Sell online with a full-featured storefront.\r
                    </p>\r
                  </a>\r
                </NavigationMenuLink>\r
              </li>\r
            </ul>\r
          </NavigationMenuContent>\r
        </NavigationMenuItem>\r
        <NavigationMenuItem>\r
          <NavigationMenuTrigger variant="glass">Pricing</NavigationMenuTrigger>\r
          <NavigationMenuContent>\r
            <ul className="grid w-[300px] gap-3 p-4">\r
              <li>\r
                <NavigationMenuLink asChild>\r
                  <a className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground" href="/">\r
                    <div className="text-sm font-medium leading-none">Starter</div>\r
                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">\r
                      Free forever. No credit card required.\r
                    </p>\r
                  </a>\r
                </NavigationMenuLink>\r
              </li>\r
            </ul>\r
          </NavigationMenuContent>\r
        </NavigationMenuItem>\r
      </NavigationMenuList>\r
    </NavigationMenu>,
  parameters: {
    backgrounds: {
      default: 'gradient'
    }
  }
}`,...(ke=(Ie=B.parameters)==null?void 0:Ie.docs)==null?void 0:ke.source}}};var Re,Ee,Te;W.parameters={...W.parameters,docs:{...(Re=W.parameters)==null?void 0:Re.docs,source:{originalSource:`{
  render: () => <NavigationMenu glass>\r
      <NavigationMenuList>\r
        <NavigationMenuItem>\r
          <NavigationMenuTrigger variant="glass">Menu</NavigationMenuTrigger>\r
          <NavigationMenuContent>\r
            <ul className="grid gap-3 p-6 w-[300px]">\r
              <li>\r
                <NavigationMenuLink asChild>\r
                  <a className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground" href="/">\r
                    <div className="text-sm font-medium leading-none">Dashboard</div>\r
                  </a>\r
                </NavigationMenuLink>\r
              </li>\r
              <li>\r
                <NavigationMenuLink asChild>\r
                  <a className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground" href="/">\r
                    <div className="text-sm font-medium leading-none">Settings</div>\r
                  </a>\r
                </NavigationMenuLink>\r
              </li>\r
            </ul>\r
          </NavigationMenuContent>\r
        </NavigationMenuItem>\r
      </NavigationMenuList>\r
    </NavigationMenu>,
  parameters: {
    backgrounds: {
      default: 'dark'
    }
  }
}`,...(Te=(Ee=W.parameters)==null?void 0:Ee.docs)==null?void 0:Te.source}}};const dt=["Default","Simple","DarkMode","Glass","GlassDark"];export{z as DarkMode,U as Default,B as Glass,W as GlassDark,H as Simple,dt as __namedExportsOrder,ut as default};
