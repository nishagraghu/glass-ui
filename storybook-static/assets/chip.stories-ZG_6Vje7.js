import{F as e}from"./iframe-BDz24H4m.js";import{c as T}from"./index-DQHfBcw3.js";import{a as W}from"./utils-DclmTqRz.js";import{m as _,h as q,b as A}from"./motion-DWBjWrEX.js";import{X as E}from"./x-CllBBB4U.js";import{M as L}from"./mail-Cu86KA3i.js";import"./preload-helper-C1FmrZbK.js";import"./createLucideIcon-C_Ro6Ey0.js";const U=T("inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",{variants:{variant:{default:"border-transparent bg-primary text-primary-foreground hover:bg-primary/80",secondary:"border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",destructive:"border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",outline:"text-foreground hover:bg-accent",glass:"border-white/30 bg-white/10 text-foreground backdrop-blur-md hover:bg-white/20 dark:border-white/20 dark:bg-black/20 dark:hover:bg-black/30","glass-primary":"border-primary/30 bg-primary/20 text-primary backdrop-blur-md hover:bg-primary/30","glass-accent":"border-accent/30 bg-accent/20 text-accent-foreground backdrop-blur-md hover:bg-accent/30"},size:{default:"h-8 px-3 text-sm",sm:"h-6 px-2 text-xs",lg:"h-10 px-4 text-base"}},defaultVariants:{variant:"default",size:"default"}});function r({className:R,variant:G,size:I,onDelete:c,icon:l,avatar:d,children:P,...M}){return e.jsxs(_.div,{className:W(U({variant:G,size:I}),R),variants:A,initial:"hidden",animate:"visible",whileHover:q,...M,children:[d&&e.jsx("span",{className:"flex-shrink-0",children:d}),l&&e.jsx("span",{className:"flex-shrink-0",children:l}),e.jsx("span",{className:"truncate",children:P}),c&&e.jsx("button",{type:"button",onClick:V=>{V.stopPropagation(),c()},className:"ml-0.5 flex-shrink-0 rounded-full p-0.5 hover:bg-black/10 dark:hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-ring",children:e.jsx(E,{className:"h-3 w-3"})})]})}r.__docgenInfo={description:"",methods:[],displayName:"Chip",props:{onDelete:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},icon:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},avatar:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""}},composes:["VariantProps"]};const Y={title:"UI/Chip",component:r,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{variant:{control:"select",options:["default","secondary","destructive","outline","glass","glass-primary","glass-accent"]},size:{control:"select",options:["sm","default","lg"]}}},a={args:{children:"Chip"}},s={args:{children:"With Icon",icon:e.jsx(L,{className:"h-3 w-3"})}},t={args:{children:"Deletable",onDelete:()=>console.log("Deleted")}},i={render:()=>e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(r,{size:"sm",children:"Small"}),e.jsx(r,{size:"default",children:"Default"}),e.jsx(r,{size:"lg",children:"Large"})]})},n={render:()=>e.jsxs("div",{className:"flex flex-wrap gap-2 p-4 rounded-lg",style:{background:"linear-gradient(135deg, #667eea 0%, #764ba2 100%)"},children:[e.jsx(r,{variant:"glass",children:"Glass"}),e.jsx(r,{variant:"glass-primary",children:"Primary"}),e.jsx(r,{variant:"glass-accent",children:"Accent"}),e.jsx(r,{variant:"glass",onDelete:()=>{},children:"Deletable"})]})},o={render:()=>e.jsxs("div",{className:"flex flex-wrap gap-2",children:[e.jsx(r,{children:"Default"}),e.jsx(r,{variant:"secondary",children:"Secondary"}),e.jsx(r,{variant:"glass",children:"Glass"}),e.jsx(r,{variant:"glass-primary",children:"Primary"})]}),parameters:{backgrounds:{default:"dark"}}};var p,m,g;a.parameters={...a.parameters,docs:{...(p=a.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    children: 'Chip'
  }
}`,...(g=(m=a.parameters)==null?void 0:m.docs)==null?void 0:g.source}}};var u,h,f;s.parameters={...s.parameters,docs:{...(u=s.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    children: 'With Icon',
    icon: <Mail className="h-3 w-3" />
  }
}`,...(f=(h=s.parameters)==null?void 0:h.docs)==null?void 0:f.source}}};var x,b,v;t.parameters={...t.parameters,docs:{...(x=t.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    children: 'Deletable',
    onDelete: () => console.log('Deleted')
  }
}`,...(v=(b=t.parameters)==null?void 0:b.docs)==null?void 0:v.source}}};var y,C,j;i.parameters={...i.parameters,docs:{...(y=i.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: () => <div className="flex items-center gap-2">\r
      <Chip size="sm">Small</Chip>\r
      <Chip size="default">Default</Chip>\r
      <Chip size="lg">Large</Chip>\r
    </div>
}`,...(j=(C=i.parameters)==null?void 0:C.docs)==null?void 0:j.source}}};var k,D,N;n.parameters={...n.parameters,docs:{...(k=n.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap gap-2 p-4 rounded-lg" style={{
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  }}>\r
      <Chip variant="glass">Glass</Chip>\r
      <Chip variant="glass-primary">Primary</Chip>\r
      <Chip variant="glass-accent">Accent</Chip>\r
      <Chip variant="glass" onDelete={() => {}}>Deletable</Chip>\r
    </div>
}`,...(N=(D=n.parameters)==null?void 0:D.docs)==null?void 0:N.source}}};var w,S,z;o.parameters={...o.parameters,docs:{...(w=o.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap gap-2">\r
      <Chip>Default</Chip>\r
      <Chip variant="secondary">Secondary</Chip>\r
      <Chip variant="glass">Glass</Chip>\r
      <Chip variant="glass-primary">Primary</Chip>\r
    </div>,
  parameters: {
    backgrounds: {
      default: 'dark'
    }
  }
}`,...(z=(S=o.parameters)==null?void 0:S.docs)==null?void 0:z.source}}};const Z=["Default","WithIcon","Deletable","Sizes","GlassVariants","DarkMode"];export{o as DarkMode,a as Default,t as Deletable,n as GlassVariants,i as Sizes,s as WithIcon,Z as __namedExportsOrder,Y as default};
