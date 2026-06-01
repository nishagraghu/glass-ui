import{F as e}from"./iframe-BDz24H4m.js";import{L as r}from"./label-CPSPGFeC.js";import{I as v}from"./input-C_EAT2g1.js";import{C as j}from"./checkbox-BcWwFGZD.js";import"./preload-helper-C1FmrZbK.js";import"./index-cC32bGNE.js";import"./index-aFKaVgUN.js";import"./index-BBBE57uZ.js";import"./index-cB7CKKJ6.js";import"./index-DQHfBcw3.js";import"./utils-DclmTqRz.js";import"./motion-DWBjWrEX.js";import"./index-B2vjtv8R.js";import"./index-BCiTUjQu.js";import"./index-GqBJ5SN_.js";import"./index-Cjm2wJKe.js";import"./index-BvGHiryW.js";import"./check-RaRK1Hj9.js";import"./createLucideIcon-C_Ro6Ey0.js";const G={title:"UI/Label",component:r,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{children:{control:"text",description:"The label text content"},htmlFor:{control:"text",description:"Associates the label with a form element"}}},a={args:{children:"Email address",htmlFor:"email"}},t={render:()=>e.jsxs("div",{className:"grid w-full max-w-sm items-center gap-1.5",children:[e.jsx(r,{htmlFor:"email",children:"Email"}),e.jsx(v,{type:"email",id:"email",placeholder:"Enter your email"})]}),parameters:{docs:{description:{story:"Label associated with an input field for better accessibility."}}}},s={render:()=>e.jsxs("div",{className:"flex items-center space-x-2",children:[e.jsx(j,{id:"terms"}),e.jsx(r,{htmlFor:"terms",className:"cursor-pointer",children:"Accept terms and conditions"})]}),parameters:{docs:{description:{story:"Label associated with a checkbox for better accessibility and click target area."}}}},i={render:()=>e.jsxs("div",{className:"grid w-full max-w-sm items-center gap-1.5",children:[e.jsxs(r,{htmlFor:"username",children:["Username ",e.jsx("span",{className:"text-destructive",children:"*"})]}),e.jsx(v,{type:"text",id:"username",placeholder:"johndoe"})]}),parameters:{docs:{description:{story:"Label indicating a required field with visual indicator."}}}},o={render:()=>e.jsx("div",{className:"p-4 rounded-lg dark",children:e.jsx(r,{htmlFor:"dark-input",className:"text-foreground",children:"Dark Mode Label"})}),parameters:{backgrounds:{default:"dark"}}};var c,d,m;a.parameters={...a.parameters,docs:{...(c=a.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    children: 'Email address',
    htmlFor: 'email'
  }
}`,...(m=(d=a.parameters)==null?void 0:d.docs)==null?void 0:m.source}}};var l,n,p;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: () => <div className="grid w-full max-w-sm items-center gap-1.5">\r
      <Label htmlFor="email">Email</Label>\r
      <Input type="email" id="email" placeholder="Enter your email" />\r
    </div>,
  parameters: {
    docs: {
      description: {
        story: 'Label associated with an input field for better accessibility.'
      }
    }
  }
}`,...(p=(n=t.parameters)==null?void 0:n.docs)==null?void 0:p.source}}};var u,h,x;s.parameters={...s.parameters,docs:{...(u=s.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: () => <div className="flex items-center space-x-2">\r
      <Checkbox id="terms" />\r
      <Label htmlFor="terms" className="cursor-pointer">Accept terms and conditions</Label>\r
    </div>,
  parameters: {
    docs: {
      description: {
        story: 'Label associated with a checkbox for better accessibility and click target area.'
      }
    }
  }
}`,...(x=(h=s.parameters)==null?void 0:h.docs)==null?void 0:x.source}}};var b,g,f;i.parameters={...i.parameters,docs:{...(b=i.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => <div className="grid w-full max-w-sm items-center gap-1.5">\r
      <Label htmlFor="username">\r
        Username <span className="text-destructive">*</span>\r
      </Label>\r
      <Input type="text" id="username" placeholder="johndoe" />\r
    </div>,
  parameters: {
    docs: {
      description: {
        story: 'Label indicating a required field with visual indicator.'
      }
    }
  }
}`,...(f=(g=i.parameters)==null?void 0:g.docs)==null?void 0:f.source}}};var k,L,y;o.parameters={...o.parameters,docs:{...(k=o.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: () => <div className="p-4 rounded-lg dark">\r
      <Label htmlFor="dark-input" className="text-foreground">Dark Mode Label</Label>\r
    </div>,
  parameters: {
    backgrounds: {
      default: 'dark'
    }
  }
}`,...(y=(L=o.parameters)==null?void 0:L.docs)==null?void 0:y.source}}};const H=["Default","WithInput","WithCheckbox","Required","DarkMode"];export{o as DarkMode,a as Default,i as Required,s as WithCheckbox,t as WithInput,H as __namedExportsOrder,G as default};
