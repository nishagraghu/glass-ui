import{P as c,F as e}from"./iframe-BDz24H4m.js";import{u as ie,c as P}from"./index-B2vjtv8R.js";import{R as ce,I as le,c as K}from"./index-BoiUvkpz.js";import{P as de}from"./index-BvGHiryW.js";import"./index-aFKaVgUN.js";import{c as ue}from"./index-cB7CKKJ6.js";import{u as me}from"./index-BFDnKnvI.js";import{u as pe}from"./index-BaxtJhVv.js";import{a as A}from"./utils-DclmTqRz.js";import{m as U,h as fe,b as ge}from"./motion-DWBjWrEX.js";import{C as I,d as E,e as D,b as M,a as V}from"./card-ac-cNSI9.js";import"./preload-helper-C1FmrZbK.js";import"./index-BCiTUjQu.js";import"./index-BDbrz7lu.js";import"./index-BtZ9HLFn.js";function be(r,t=[]){let n=[];function s(l,o){const i=c.createContext(o),d=n.length;n=[...n,o];const m=u=>{var R;const{scope:f,children:S,...h}=u,x=((R=f==null?void 0:f[r])==null?void 0:R[d])||i,oe=c.useMemo(()=>h,Object.values(h));return e.jsx(x.Provider,{value:oe,children:S})};m.displayName=l+"Provider";function p(u,f){var x;const S=((x=f==null?void 0:f[r])==null?void 0:x[d])||i,h=c.useContext(S);if(h)return h;if(o!==void 0)return o;throw new Error(`\`${u}\` must be used within \`${l}\``)}return[m,p]}const a=()=>{const l=n.map(o=>c.createContext(o));return function(i){const d=(i==null?void 0:i[r])||l;return c.useMemo(()=>({[`__scope${r}`]:{...i,[r]:d}}),[i,d])}};return a.scopeName=r,[s,he(a,...t)]}function he(...r){const t=r[0];if(r.length===1)return t;const n=()=>{const s=r.map(a=>({useScope:a(),scopeName:a.scopeName}));return function(l){const o=s.reduce((i,{useScope:d,scopeName:m})=>{const u=d(l)[`__scope${m}`];return{...i,...u}},{});return c.useMemo(()=>({[`__scope${t.scopeName}`]:o}),[o])}};return n.scopeName=t.scopeName,n}function ve(r){const t=xe(r),n=c.forwardRef((s,a)=>{const{children:l,...o}=s,i=c.Children.toArray(l),d=i.find(Ce);if(d){const m=d.props.children,p=i.map(u=>u===d?c.Children.count(m)>1?c.Children.only(null):c.isValidElement(m)?m.props.children:null:u);return e.jsx(t,{...o,ref:a,children:c.isValidElement(m)?c.cloneElement(m,void 0,p):null})}return e.jsx(t,{...o,ref:a,children:l})});return n.displayName=`${r}.Slot`,n}function xe(r){const t=c.forwardRef((n,s)=>{const{children:a,...l}=n;if(c.isValidElement(a)){const o=Ne(a),i=je(l,a.props);return a.type!==c.Fragment&&(i.ref=s?ue(s,o):o),c.cloneElement(a,i)}return c.Children.count(a)>1?c.Children.only(null):null});return t.displayName=`${r}.SlotClone`,t}var Te=Symbol("radix.slottable");function Ce(r){return c.isValidElement(r)&&typeof r.type=="function"&&"__radixId"in r.type&&r.type.__radixId===Te}function je(r,t){const n={...t};for(const s in t){const a=r[s],l=t[s];/^on[A-Z]/.test(s)?a&&l?n[s]=(...i)=>{const d=l(...i);return a(...i),d}:a&&(n[s]=a):s==="style"?n[s]={...a,...l}:s==="className"&&(n[s]=[a,l].filter(Boolean).join(" "))}return{...r,...n}}function Ne(r){var s,a;let t=(s=Object.getOwnPropertyDescriptor(r.props,"ref"))==null?void 0:s.get,n=t&&"isReactWarning"in t&&t.isReactWarning;return n?r.ref:(t=(a=Object.getOwnPropertyDescriptor(r,"ref"))==null?void 0:a.get,n=t&&"isReactWarning"in t&&t.isReactWarning,n?r.props.ref:r.props.ref||r.ref)}var we=["a","button","div","form","h2","h3","img","input","label","li","nav","ol","p","select","span","svg","ul"],N=we.reduce((r,t)=>{const n=ve(`Primitive.${t}`),s=c.forwardRef((a,l)=>{const{asChild:o,...i}=a,d=o?n:t;return typeof window<"u"&&(window[Symbol.for("radix-ui")]=!0),e.jsx(d,{...i,ref:l})});return s.displayName=`Primitive.${t}`,{...r,[t]:s}},{}),w="Tabs",[ye]=be(w,[K]),q=K(),[Se,_]=ye(w),z=c.forwardRef((r,t)=>{const{__scopeTabs:n,value:s,onValueChange:a,defaultValue:l,orientation:o="horizontal",dir:i,activationMode:d="automatic",...m}=r,p=me(i),[u,f]=ie({prop:s,onChange:a,defaultProp:l??"",caller:w});return e.jsx(Se,{scope:n,baseId:pe(),value:u,onValueChange:f,orientation:o,dir:p,activationMode:d,children:e.jsx(N.div,{dir:p,"data-orientation":o,...m,ref:t})})});z.displayName=w;var Z="TabsList",J=c.forwardRef((r,t)=>{const{__scopeTabs:n,loop:s=!0,...a}=r,l=_(Z,n),o=q(n);return e.jsx(ce,{asChild:!0,...o,orientation:l.orientation,dir:l.dir,loop:s,children:e.jsx(N.div,{role:"tablist","aria-orientation":l.orientation,...a,ref:t})})});J.displayName=Z;var Q="TabsTrigger",X=c.forwardRef((r,t)=>{const{__scopeTabs:n,value:s,disabled:a=!1,...l}=r,o=_(Q,n),i=q(n),d=re(o.baseId,s),m=te(o.baseId,s),p=s===o.value;return e.jsx(le,{asChild:!0,...i,focusable:!a,active:p,children:e.jsx(N.button,{type:"button",role:"tab","aria-selected":p,"aria-controls":m,"data-state":p?"active":"inactive","data-disabled":a?"":void 0,disabled:a,id:d,...l,ref:t,onMouseDown:P(r.onMouseDown,u=>{!a&&u.button===0&&u.ctrlKey===!1?o.onValueChange(s):u.preventDefault()}),onKeyDown:P(r.onKeyDown,u=>{[" ","Enter"].includes(u.key)&&o.onValueChange(s)}),onFocus:P(r.onFocus,()=>{const u=o.activationMode!=="manual";!p&&!a&&u&&o.onValueChange(s)})})})});X.displayName=Q;var Y="TabsContent",ee=c.forwardRef((r,t)=>{const{__scopeTabs:n,value:s,forceMount:a,children:l,...o}=r,i=_(Y,n),d=re(i.baseId,s),m=te(i.baseId,s),p=s===i.value,u=c.useRef(p);return c.useEffect(()=>{const f=requestAnimationFrame(()=>u.current=!1);return()=>cancelAnimationFrame(f)},[]),e.jsx(de,{present:a||p,children:({present:f})=>e.jsx(N.div,{"data-state":p?"active":"inactive","data-orientation":i.orientation,role:"tabpanel","aria-labelledby":d,hidden:!f,id:m,tabIndex:0,...o,ref:t,style:{...r.style,animationDuration:u.current?"0s":void 0},children:f&&l})})});ee.displayName=Y;function re(r,t){return`${r}-trigger-${t}`}function te(r,t){return`${r}-content-${t}`}var Pe=z,se=J,ne=X,ae=ee;const y=Pe,v=c.forwardRef(({className:r,...t},n)=>e.jsx(se,{ref:n,className:A("inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground glass",r),...t}));v.displayName=se.displayName;const g=c.forwardRef(({className:r,children:t,...n},s)=>e.jsx(ne,{asChild:!0,ref:s,...n,children:e.jsx(U.button,{className:A("inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm",r),whileHover:fe,whileTap:{scale:.97},children:t})}));g.displayName=ne.displayName;const b=c.forwardRef(({className:r,children:t,...n},s)=>e.jsx(ae,{asChild:!0,ref:s,...n,children:e.jsx(U.div,{className:A("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",r),variants:ge,initial:"hidden",animate:"visible",children:t})}));b.displayName=ae.displayName;v.__docgenInfo={description:"",methods:[]};g.__docgenInfo={description:"",methods:[]};b.__docgenInfo={description:"",methods:[]};const Be={title:"UI/Tabs",component:y,parameters:{layout:"centered"},tags:["autodocs"]},T={render:()=>e.jsxs(y,{defaultValue:"account",className:"w-[400px]",children:[e.jsxs(v,{className:"grid w-full grid-cols-2",children:[e.jsx(g,{value:"account",children:"Account"}),e.jsx(g,{value:"password",children:"Password"})]}),e.jsx(b,{value:"account",children:e.jsxs(I,{children:[e.jsxs(E,{children:[e.jsx(D,{children:"Account"}),e.jsx(M,{children:"Make changes to your account here. Click save when you're done."})]}),e.jsx(V,{className:"space-y-2",children:e.jsx("p",{children:"Account settings content goes here."})})]})}),e.jsx(b,{value:"password",children:e.jsxs(I,{children:[e.jsxs(E,{children:[e.jsx(D,{children:"Password"}),e.jsx(M,{children:"Change your password here. After saving, you'll be logged out."})]}),e.jsx(V,{className:"space-y-2",children:e.jsx("p",{children:"Password settings content goes here."})})]})})]})},C={render:()=>e.jsxs(y,{defaultValue:"tab1",className:"w-[400px]",children:[e.jsxs(v,{className:"grid w-full grid-cols-3",children:[e.jsx(g,{value:"tab1",children:"Overview"}),e.jsx(g,{value:"tab2",children:"Analytics"}),e.jsx(g,{value:"tab3",children:"Reports"})]}),e.jsx(b,{value:"tab1",children:e.jsxs("div",{className:"p-4 rounded-lg border",children:[e.jsx("h3",{className:"font-medium",children:"Overview Content"}),e.jsx("p",{className:"text-sm text-muted-foreground mt-2",children:"This is the overview tab content."})]})}),e.jsx(b,{value:"tab2",children:e.jsxs("div",{className:"p-4 rounded-lg border",children:[e.jsx("h3",{className:"font-medium",children:"Analytics Content"}),e.jsx("p",{className:"text-sm text-muted-foreground mt-2",children:"This is the analytics tab content."})]})}),e.jsx(b,{value:"tab3",children:e.jsxs("div",{className:"p-4 rounded-lg border",children:[e.jsx("h3",{className:"font-medium",children:"Reports Content"}),e.jsx("p",{className:"text-sm text-muted-foreground mt-2",children:"This is the reports tab content."})]})})]})},j={render:()=>e.jsxs(y,{defaultValue:"account",className:"w-[400px]",children:[e.jsxs(v,{className:"grid w-full grid-cols-2",children:[e.jsx(g,{value:"account",children:"Account"}),e.jsx(g,{value:"password",children:"Password"})]}),e.jsx(b,{value:"account",children:e.jsxs("div",{className:"p-4 rounded-lg glass-panel",children:[e.jsx("h3",{className:"font-medium",children:"Account Settings"}),e.jsx("p",{className:"text-sm text-muted-foreground mt-2",children:"Manage your account settings here."})]})})]}),parameters:{backgrounds:{default:"dark"}}};var k,$,L;T.parameters={...T.parameters,docs:{...(k=T.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: () => <Tabs defaultValue="account" className="w-[400px]">\r
      <TabsList className="grid w-full grid-cols-2">\r
        <TabsTrigger value="account">Account</TabsTrigger>\r
        <TabsTrigger value="password">Password</TabsTrigger>\r
      </TabsList>\r
      <TabsContent value="account">\r
        <Card>\r
          <CardHeader>\r
            <CardTitle>Account</CardTitle>\r
            <CardDescription>\r
              Make changes to your account here. Click save when you're done.\r
            </CardDescription>\r
          </CardHeader>\r
          <CardContent className="space-y-2">\r
            <p>Account settings content goes here.</p>\r
          </CardContent>\r
        </Card>\r
      </TabsContent>\r
      <TabsContent value="password">\r
        <Card>\r
          <CardHeader>\r
            <CardTitle>Password</CardTitle>\r
            <CardDescription>\r
              Change your password here. After saving, you'll be logged out.\r
            </CardDescription>\r
          </CardHeader>\r
          <CardContent className="space-y-2">\r
            <p>Password settings content goes here.</p>\r
          </CardContent>\r
        </Card>\r
      </TabsContent>\r
    </Tabs>
}`,...(L=($=T.parameters)==null?void 0:$.docs)==null?void 0:L.source}}};var O,F,H;C.parameters={...C.parameters,docs:{...(O=C.parameters)==null?void 0:O.docs,source:{originalSource:`{
  render: () => <Tabs defaultValue="tab1" className="w-[400px]">\r
      <TabsList className="grid w-full grid-cols-3">\r
        <TabsTrigger value="tab1">Overview</TabsTrigger>\r
        <TabsTrigger value="tab2">Analytics</TabsTrigger>\r
        <TabsTrigger value="tab3">Reports</TabsTrigger>\r
      </TabsList>\r
      <TabsContent value="tab1">\r
        <div className="p-4 rounded-lg border">\r
          <h3 className="font-medium">Overview Content</h3>\r
          <p className="text-sm text-muted-foreground mt-2">\r
            This is the overview tab content.\r
          </p>\r
        </div>\r
      </TabsContent>\r
      <TabsContent value="tab2">\r
        <div className="p-4 rounded-lg border">\r
          <h3 className="font-medium">Analytics Content</h3>\r
          <p className="text-sm text-muted-foreground mt-2">\r
            This is the analytics tab content.\r
          </p>\r
        </div>\r
      </TabsContent>\r
      <TabsContent value="tab3">\r
        <div className="p-4 rounded-lg border">\r
          <h3 className="font-medium">Reports Content</h3>\r
          <p className="text-sm text-muted-foreground mt-2">\r
            This is the reports tab content.\r
          </p>\r
        </div>\r
      </TabsContent>\r
    </Tabs>
}`,...(H=(F=C.parameters)==null?void 0:F.docs)==null?void 0:H.source}}};var G,B,W;j.parameters={...j.parameters,docs:{...(G=j.parameters)==null?void 0:G.docs,source:{originalSource:`{
  render: () => <Tabs defaultValue="account" className="w-[400px]">\r
      <TabsList className="grid w-full grid-cols-2">\r
        <TabsTrigger value="account">Account</TabsTrigger>\r
        <TabsTrigger value="password">Password</TabsTrigger>\r
      </TabsList>\r
      <TabsContent value="account">\r
        <div className="p-4 rounded-lg glass-panel">\r
          <h3 className="font-medium">Account Settings</h3>\r
          <p className="text-sm text-muted-foreground mt-2">\r
            Manage your account settings here.\r
          </p>\r
        </div>\r
      </TabsContent>\r
    </Tabs>,
  parameters: {
    backgrounds: {
      default: 'dark'
    }
  }
}`,...(W=(B=j.parameters)==null?void 0:B.docs)==null?void 0:W.source}}};const We=["Default","ThreeTabs","DarkMode"];export{j as DarkMode,T as Default,C as ThreeTabs,We as __namedExportsOrder,Be as default};
