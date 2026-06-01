import{P as I,F as e}from"./iframe-BDz24H4m.js";import{c as M}from"./index-DQHfBcw3.js";import{a as s}from"./utils-DclmTqRz.js";import"./preload-helper-C1FmrZbK.js";const u=M("shrink-0 bg-border",{variants:{orientation:{horizontal:"h-[1px] w-full",vertical:"h-full w-[1px]"},variant:{default:"bg-border",glass:"bg-white/20 dark:bg-white/10",primary:"bg-primary/30"}},defaultVariants:{orientation:"horizontal",variant:"default"}}),a=I.forwardRef(({className:x,orientation:r,variant:p,text:g,textPosition:m="center",...f},v)=>g&&r!=="vertical"?e.jsxs("div",{ref:v,className:s("flex items-center w-full",m==="left"&&"[&>span]:pr-4",m==="right"&&"[&>span]:pl-4",m==="center"&&"[&>span]:px-4",x),...f,children:[e.jsx("div",{className:s("flex-1",u({orientation:r,variant:p}))}),e.jsx("span",{className:"text-sm text-muted-foreground whitespace-nowrap",children:g}),e.jsx("div",{className:s("flex-1",u({orientation:r,variant:p}))})]}):e.jsx("div",{ref:v,className:s(u({orientation:r,variant:p}),x),...f}));a.displayName="Divider";a.__docgenInfo={description:"",methods:[],displayName:"Divider",props:{text:{required:!1,tsType:{name:"string"},description:""},textPosition:{required:!1,tsType:{name:"union",raw:'"left" | "center" | "right"',elements:[{name:"literal",value:'"left"'},{name:"literal",value:'"center"'},{name:"literal",value:'"right"'}]},description:"",defaultValue:{value:'"center"',computed:!1}}},composes:["VariantProps"]};const C={title:"UI/Divider",component:a,parameters:{layout:"centered"},tags:["autodocs"]},t={args:{className:"w-[300px]"}},n={args:{text:"OR",className:"w-[300px]"}},o={args:{text:"Left",textPosition:"left",className:"w-[300px]"}},i={args:{text:"Right",textPosition:"right",className:"w-[300px]"}},c={args:{orientation:"vertical",className:"h-[100px]"}},l={args:{variant:"glass",className:"w-[300px]"},parameters:{backgrounds:{default:"gradient"}}},d={render:()=>e.jsxs("div",{className:"w-[300px] space-y-4",children:[e.jsx(a,{}),e.jsx(a,{text:"With Text"}),e.jsx(a,{variant:"glass"})]}),parameters:{backgrounds:{default:"dark"}}};var h,w,N;t.parameters={...t.parameters,docs:{...(h=t.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    className: 'w-[300px]'
  }
}`,...(N=(w=t.parameters)==null?void 0:w.docs)==null?void 0:N.source}}};var b,D,j;n.parameters={...n.parameters,docs:{...(b=n.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    text: 'OR',
    className: 'w-[300px]'
  }
}`,...(j=(D=n.parameters)==null?void 0:D.docs)==null?void 0:j.source}}};var k,T,y;o.parameters={...o.parameters,docs:{...(k=o.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    text: 'Left',
    textPosition: 'left',
    className: 'w-[300px]'
  }
}`,...(y=(T=o.parameters)==null?void 0:T.docs)==null?void 0:y.source}}};var R,S,V;i.parameters={...i.parameters,docs:{...(R=i.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    text: 'Right',
    textPosition: 'right',
    className: 'w-[300px]'
  }
}`,...(V=(S=i.parameters)==null?void 0:S.docs)==null?void 0:V.source}}};var P,L,W;c.parameters={...c.parameters,docs:{...(P=c.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    orientation: 'vertical',
    className: 'h-[100px]'
  }
}`,...(W=(L=c.parameters)==null?void 0:L.docs)==null?void 0:W.source}}};var _,E,O;l.parameters={...l.parameters,docs:{...(_=l.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    variant: 'glass',
    className: 'w-[300px]'
  },
  parameters: {
    backgrounds: {
      default: 'gradient'
    }
  }
}`,...(O=(E=l.parameters)==null?void 0:E.docs)==null?void 0:O.source}}};var q,z,G;d.parameters={...d.parameters,docs:{...(q=d.parameters)==null?void 0:q.docs,source:{originalSource:`{
  render: () => <div className="w-[300px] space-y-4">\r
      <Divider />\r
      <Divider text="With Text" />\r
      <Divider variant="glass" />\r
    </div>,
  parameters: {
    backgrounds: {
      default: 'dark'
    }
  }
}`,...(G=(z=d.parameters)==null?void 0:z.docs)==null?void 0:G.source}}};const H=["Default","WithText","TextLeft","TextRight","Vertical","Glass","DarkMode"];export{d as DarkMode,t as Default,l as Glass,o as TextLeft,i as TextRight,c as Vertical,n as WithText,H as __namedExportsOrder,C as default};
