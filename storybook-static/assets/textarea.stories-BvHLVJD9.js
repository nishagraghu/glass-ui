import{P as C,F as e}from"./iframe-BDz24H4m.js";import{a as M}from"./utils-DclmTqRz.js";import{m as R,b as W}from"./motion-DWBjWrEX.js";import{L as i}from"./label-CPSPGFeC.js";import"./preload-helper-C1FmrZbK.js";import"./index-cC32bGNE.js";import"./index-aFKaVgUN.js";import"./index-BBBE57uZ.js";import"./index-cB7CKKJ6.js";import"./index-DQHfBcw3.js";const a=C.forwardRef(({className:D,...L},S)=>e.jsx(R.textarea,{className:M("flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 glass-input resize-y",D),ref:S,variants:W,initial:"hidden",animate:"visible",...L}));a.displayName="Textarea";a.__docgenInfo={description:"",methods:[],displayName:"Textarea"};const B={title:"UI/Textarea",component:a,parameters:{layout:"centered"},tags:["autodocs"]},r={args:{placeholder:"Type your message here.",className:"w-[300px]"}},s={render:()=>e.jsxs("div",{className:"grid w-full max-w-sm gap-1.5",children:[e.jsx(i,{htmlFor:"message",children:"Message"}),e.jsx(a,{id:"message",placeholder:"Type your message here."})]})},o={args:{placeholder:"Disabled textarea",disabled:!0,className:"w-[300px]"}},l={args:{value:"This is a pre-filled textarea with some content.",className:"w-[300px]"}},t={render:()=>e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsx(i,{className:"mb-2 block",children:"Default (resize-y)"}),e.jsx(a,{className:"w-[300px]",placeholder:"Can resize vertically"})]}),e.jsxs("div",{children:[e.jsx(i,{className:"mb-2 block",children:"No resize"}),e.jsx(a,{className:"w-[300px] resize-none",placeholder:"Cannot resize"})]})]})},n={args:{placeholder:"Type your message here...",className:"w-[300px]"},parameters:{backgrounds:{default:"dark"}}};var c,d,m;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    placeholder: 'Type your message here.',
    className: 'w-[300px]'
  }
}`,...(m=(d=r.parameters)==null?void 0:d.docs)==null?void 0:m.source}}};var p,u,x;s.parameters={...s.parameters,docs:{...(p=s.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: () => <div className="grid w-full max-w-sm gap-1.5">\r
      <Label htmlFor="message">Message</Label>\r
      <Textarea id="message" placeholder="Type your message here." />\r
    </div>
}`,...(x=(u=s.parameters)==null?void 0:u.docs)==null?void 0:x.source}}};var g,h,b;o.parameters={...o.parameters,docs:{...(g=o.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    placeholder: 'Disabled textarea',
    disabled: true,
    className: 'w-[300px]'
  }
}`,...(b=(h=o.parameters)==null?void 0:h.docs)==null?void 0:b.source}}};var f,N,y;l.parameters={...l.parameters,docs:{...(f=l.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    value: 'This is a pre-filled textarea with some content.',
    className: 'w-[300px]'
  }
}`,...(y=(N=l.parameters)==null?void 0:N.docs)==null?void 0:y.source}}};var v,w,T;t.parameters={...t.parameters,docs:{...(v=t.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: () => <div className="space-y-4">\r
      <div>\r
        <Label className="mb-2 block">Default (resize-y)</Label>\r
        <Textarea className="w-[300px]" placeholder="Can resize vertically" />\r
      </div>\r
      <div>\r
        <Label className="mb-2 block">No resize</Label>\r
        <Textarea className="w-[300px] resize-none" placeholder="Cannot resize" />\r
      </div>\r
    </div>
}`,...(T=(w=t.parameters)==null?void 0:w.docs)==null?void 0:T.source}}};var z,j,k;n.parameters={...n.parameters,docs:{...(z=n.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    placeholder: 'Type your message here...',
    className: 'w-[300px]'
  },
  parameters: {
    backgrounds: {
      default: 'dark'
    }
  }
}`,...(k=(j=n.parameters)==null?void 0:j.docs)==null?void 0:k.source}}};const G=["Default","WithLabel","Disabled","WithValue","Resize","DarkMode"];export{n as DarkMode,r as Default,o as Disabled,t as Resize,s as WithLabel,l as WithValue,G as __namedExportsOrder,B as default};
