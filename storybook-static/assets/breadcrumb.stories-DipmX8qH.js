import{P as u,F as r}from"./iframe-BDz24H4m.js";import{S as O}from"./index-BBBE57uZ.js";import{c as A}from"./index-DQHfBcw3.js";import{a as o}from"./utils-DclmTqRz.js";import{m as J,b as K}from"./motion-DWBjWrEX.js";import{C as Q}from"./chevron-right-DXqM3Gk9.js";import{c as X}from"./createLucideIcon-C_Ro6Ey0.js";import"./preload-helper-C1FmrZbK.js";import"./index-cB7CKKJ6.js";/**
 * @license lucide-react v1.17.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y=[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}]],Z=X("ellipsis",Y),$=A("",{variants:{variant:{default:"",glass:"backdrop-blur-md bg-white/10 dark:bg-black/20 border border-white/20 dark:border-white/10 rounded-lg px-4",pill:"backdrop-blur-md bg-white/10 dark:bg-black/20 border border-white/20 dark:border-white/10 rounded-full px-5"},size:{default:"py-2 text-sm",sm:"py-1 text-xs",lg:"py-3 text-base"}},defaultVariants:{variant:"default",size:"default"}}),n=u.forwardRef(({variant:d,size:c,glass:m,className:j,...g},W)=>{const F=m?"glass":d;return r.jsx(J.nav,{ref:W,"aria-label":"breadcrumb",className:o($({variant:F,size:c}),j),variants:K,initial:"hidden",animate:"visible",...g})});n.displayName="Breadcrumb";const t=u.forwardRef(({className:d,...c},m)=>r.jsx("ol",{ref:m,className:o("flex flex-wrap items-center gap-1.5 break-words text-sm text-muted-foreground sm:gap-2.5",d),...c}));t.displayName="BreadcrumbList";const e=u.forwardRef(({className:d,...c},m)=>r.jsx("li",{ref:m,className:o("inline-flex items-center gap-1.5",d),...c}));e.displayName="BreadcrumbItem";const s=u.forwardRef(({asChild:d,className:c,...m},j)=>{const g=d?O:"a";return r.jsx(g,{ref:j,className:o("transition-colors hover:text-foreground",c),...m})});s.displayName="BreadcrumbLink";const i=u.forwardRef(({className:d,...c},m)=>r.jsx("span",{ref:m,role:"link","aria-disabled":"true","aria-current":"page",className:o("font-normal text-foreground",d),...c}));i.displayName="BreadcrumbPage";const a=({children:d,className:c,...m})=>r.jsx("li",{role:"presentation","aria-hidden":"true",className:o("[&>svg]:size-3.5",c),...m,children:d??r.jsx(Q,{})});a.displayName="BreadcrumbSeparator";const k=({className:d,...c})=>r.jsxs("span",{role:"presentation","aria-hidden":"true",className:o("flex h-9 w-9 items-center justify-center",d),...c,children:[r.jsx(Z,{className:"h-4 w-4"}),r.jsx("span",{className:"sr-only",children:"More"})]});k.displayName="BreadcrumbEllipsis";n.__docgenInfo={description:"",methods:[],displayName:"Breadcrumb",props:{separator:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},variant:{required:!1,tsType:{name:'VariantProps["variant"]',raw:'VariantProps<typeof breadcrumbVariants>["variant"]'},description:""},size:{required:!1,tsType:{name:'VariantProps["size"]',raw:'VariantProps<typeof breadcrumbVariants>["size"]'},description:""},glass:{required:!1,tsType:{name:"boolean"},description:""}}};t.__docgenInfo={description:"",methods:[],displayName:"BreadcrumbList"};e.__docgenInfo={description:"",methods:[],displayName:"BreadcrumbItem"};s.__docgenInfo={description:"",methods:[],displayName:"BreadcrumbLink",props:{asChild:{required:!1,tsType:{name:"boolean"},description:""}}};i.__docgenInfo={description:"",methods:[],displayName:"BreadcrumbPage"};a.__docgenInfo={description:"",methods:[],displayName:"BreadcrumbSeparator"};k.__docgenInfo={description:"",methods:[],displayName:"BreadcrumbEllipsis"};const ir={title:"UI/Breadcrumb",component:n,parameters:{layout:"centered"},tags:["autodocs"]},b={render:()=>r.jsx(n,{children:r.jsxs(t,{children:[r.jsx(e,{children:r.jsx(s,{href:"/",children:"Home"})}),r.jsx(a,{}),r.jsx(e,{children:r.jsx(s,{href:"/components",children:"Components"})}),r.jsx(a,{}),r.jsx(e,{children:r.jsx(i,{children:"Breadcrumb"})})]})})},l={render:()=>r.jsx(n,{children:r.jsxs(t,{children:[r.jsx(e,{children:r.jsx(s,{href:"/",children:"Home"})}),r.jsx(a,{}),r.jsx(e,{children:r.jsx(k,{})}),r.jsx(a,{}),r.jsx(e,{children:r.jsx(s,{href:"/components",children:"Components"})}),r.jsx(a,{}),r.jsx(e,{children:r.jsx(i,{children:"Breadcrumb"})})]})})},p={render:()=>r.jsx(n,{children:r.jsxs(t,{children:[r.jsx(e,{children:r.jsx(s,{href:"/",children:"Home"})}),r.jsx(a,{children:"/"}),r.jsx(e,{children:r.jsx(s,{href:"/components",children:"Components"})}),r.jsx(a,{children:"/"}),r.jsx(e,{children:r.jsx(i,{children:"Breadcrumb"})})]})})},B={render:()=>r.jsx(n,{children:r.jsxs(t,{children:[r.jsx(e,{children:r.jsx(s,{href:"/",children:"Home"})}),r.jsx(a,{}),r.jsx(e,{children:r.jsx(s,{href:"/components",children:"Components"})}),r.jsx(a,{}),r.jsx(e,{children:r.jsx(i,{children:"Breadcrumb"})})]})}),parameters:{backgrounds:{default:"dark"}}},h={render:()=>r.jsx(n,{variant:"glass",children:r.jsxs(t,{children:[r.jsx(e,{children:r.jsx(s,{href:"/",children:"Home"})}),r.jsx(a,{}),r.jsx(e,{children:r.jsx(s,{href:"/components",children:"Components"})}),r.jsx(a,{}),r.jsx(e,{children:r.jsx(i,{children:"Breadcrumb"})})]})}),parameters:{backgrounds:{default:"gradient"}}},x={render:()=>r.jsx(n,{variant:"pill",size:"sm",children:r.jsxs(t,{children:[r.jsx(e,{children:r.jsx(s,{href:"/",children:"Home"})}),r.jsx(a,{}),r.jsx(e,{children:r.jsx(s,{href:"/library",children:"Library"})}),r.jsx(a,{}),r.jsx(e,{children:r.jsx(i,{children:"Pill Variant"})})]})}),parameters:{backgrounds:{default:"gradient"}}},f={render:()=>r.jsx(n,{glass:!0,size:"lg",children:r.jsxs(t,{children:[r.jsx(e,{children:r.jsx(s,{href:"/",children:"Home"})}),r.jsx(a,{}),r.jsx(e,{children:r.jsx(s,{href:"/docs",children:"Documentation"})}),r.jsx(a,{}),r.jsx(e,{children:r.jsx(i,{children:"Large Glass"})})]})}),parameters:{backgrounds:{default:"gradient"}}};var I,L,y;b.parameters={...b.parameters,docs:{...(I=b.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render: () => <Breadcrumb>\r
      <BreadcrumbList>\r
        <BreadcrumbItem>\r
          <BreadcrumbLink href="/">Home</BreadcrumbLink>\r
        </BreadcrumbItem>\r
        <BreadcrumbSeparator />\r
        <BreadcrumbItem>\r
          <BreadcrumbLink href="/components">Components</BreadcrumbLink>\r
        </BreadcrumbItem>\r
        <BreadcrumbSeparator />\r
        <BreadcrumbItem>\r
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>\r
        </BreadcrumbItem>\r
      </BreadcrumbList>\r
    </Breadcrumb>
}`,...(y=(L=b.parameters)==null?void 0:L.docs)==null?void 0:y.source}}};var S,N,P;l.parameters={...l.parameters,docs:{...(S=l.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: () => <Breadcrumb>\r
      <BreadcrumbList>\r
        <BreadcrumbItem>\r
          <BreadcrumbLink href="/">Home</BreadcrumbLink>\r
        </BreadcrumbItem>\r
        <BreadcrumbSeparator />\r
        <BreadcrumbItem>\r
          <BreadcrumbEllipsis />\r
        </BreadcrumbItem>\r
        <BreadcrumbSeparator />\r
        <BreadcrumbItem>\r
          <BreadcrumbLink href="/components">Components</BreadcrumbLink>\r
        </BreadcrumbItem>\r
        <BreadcrumbSeparator />\r
        <BreadcrumbItem>\r
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>\r
        </BreadcrumbItem>\r
      </BreadcrumbList>\r
    </Breadcrumb>
}`,...(P=(N=l.parameters)==null?void 0:N.docs)==null?void 0:P.source}}};var v,w,_;p.parameters={...p.parameters,docs:{...(v=p.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: () => <Breadcrumb>\r
      <BreadcrumbList>\r
        <BreadcrumbItem>\r
          <BreadcrumbLink href="/">Home</BreadcrumbLink>\r
        </BreadcrumbItem>\r
        <BreadcrumbSeparator>/</BreadcrumbSeparator>\r
        <BreadcrumbItem>\r
          <BreadcrumbLink href="/components">Components</BreadcrumbLink>\r
        </BreadcrumbItem>\r
        <BreadcrumbSeparator>/</BreadcrumbSeparator>\r
        <BreadcrumbItem>\r
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>\r
        </BreadcrumbItem>\r
      </BreadcrumbList>\r
    </Breadcrumb>
}`,...(_=(w=p.parameters)==null?void 0:w.docs)==null?void 0:_.source}}};var C,H,z;B.parameters={...B.parameters,docs:{...(C=B.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: () => <Breadcrumb>\r
      <BreadcrumbList>\r
        <BreadcrumbItem>\r
          <BreadcrumbLink href="/">Home</BreadcrumbLink>\r
        </BreadcrumbItem>\r
        <BreadcrumbSeparator />\r
        <BreadcrumbItem>\r
          <BreadcrumbLink href="/components">Components</BreadcrumbLink>\r
        </BreadcrumbItem>\r
        <BreadcrumbSeparator />\r
        <BreadcrumbItem>\r
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>\r
        </BreadcrumbItem>\r
      </BreadcrumbList>\r
    </Breadcrumb>,
  parameters: {
    backgrounds: {
      default: 'dark'
    }
  }
}`,...(z=(H=B.parameters)==null?void 0:H.docs)==null?void 0:z.source}}};var R,V,E;h.parameters={...h.parameters,docs:{...(R=h.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: () => <Breadcrumb variant="glass">\r
      <BreadcrumbList>\r
        <BreadcrumbItem>\r
          <BreadcrumbLink href="/">Home</BreadcrumbLink>\r
        </BreadcrumbItem>\r
        <BreadcrumbSeparator />\r
        <BreadcrumbItem>\r
          <BreadcrumbLink href="/components">Components</BreadcrumbLink>\r
        </BreadcrumbItem>\r
        <BreadcrumbSeparator />\r
        <BreadcrumbItem>\r
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>\r
        </BreadcrumbItem>\r
      </BreadcrumbList>\r
    </Breadcrumb>,
  parameters: {
    backgrounds: {
      default: 'gradient'
    }
  }
}`,...(E=(V=h.parameters)==null?void 0:V.docs)==null?void 0:E.source}}};var D,G,q;x.parameters={...x.parameters,docs:{...(D=x.parameters)==null?void 0:D.docs,source:{originalSource:`{
  render: () => <Breadcrumb variant="pill" size="sm">\r
      <BreadcrumbList>\r
        <BreadcrumbItem>\r
          <BreadcrumbLink href="/">Home</BreadcrumbLink>\r
        </BreadcrumbItem>\r
        <BreadcrumbSeparator />\r
        <BreadcrumbItem>\r
          <BreadcrumbLink href="/library">Library</BreadcrumbLink>\r
        </BreadcrumbItem>\r
        <BreadcrumbSeparator />\r
        <BreadcrumbItem>\r
          <BreadcrumbPage>Pill Variant</BreadcrumbPage>\r
        </BreadcrumbItem>\r
      </BreadcrumbList>\r
    </Breadcrumb>,
  parameters: {
    backgrounds: {
      default: 'gradient'
    }
  }
}`,...(q=(G=x.parameters)==null?void 0:G.docs)==null?void 0:q.source}}};var T,M,U;f.parameters={...f.parameters,docs:{...(T=f.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: () => <Breadcrumb glass size="lg">\r
      <BreadcrumbList>\r
        <BreadcrumbItem>\r
          <BreadcrumbLink href="/">Home</BreadcrumbLink>\r
        </BreadcrumbItem>\r
        <BreadcrumbSeparator />\r
        <BreadcrumbItem>\r
          <BreadcrumbLink href="/docs">Documentation</BreadcrumbLink>\r
        </BreadcrumbItem>\r
        <BreadcrumbSeparator />\r
        <BreadcrumbItem>\r
          <BreadcrumbPage>Large Glass</BreadcrumbPage>\r
        </BreadcrumbItem>\r
      </BreadcrumbList>\r
    </Breadcrumb>,
  parameters: {
    backgrounds: {
      default: 'gradient'
    }
  }
}`,...(U=(M=f.parameters)==null?void 0:M.docs)==null?void 0:U.source}}};const or=["Default","WithEllipsis","CustomSeparator","DarkMode","Glass","Pill","GlassLarge"];export{p as CustomSeparator,B as DarkMode,b as Default,h as Glass,f as GlassLarge,x as Pill,l as WithEllipsis,or as __namedExportsOrder,ir as default};
