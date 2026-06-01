import{F as e}from"./iframe-BDz24H4m.js";import{I as r}from"./input-C_EAT2g1.js";import{L as a}from"./label-CPSPGFeC.js";import{B as _}from"./button-BRCsnH5s.js";import"./preload-helper-C1FmrZbK.js";import"./utils-DclmTqRz.js";import"./motion-DWBjWrEX.js";import"./index-cC32bGNE.js";import"./index-aFKaVgUN.js";import"./index-BBBE57uZ.js";import"./index-cB7CKKJ6.js";import"./index-DQHfBcw3.js";import"./createLucideIcon-C_Ro6Ey0.js";const $={title:"UI/Input",component:r,parameters:{layout:"centered",docs:{description:{component:"A form input component with glassmorphism styling support."}}},tags:["autodocs"],argTypes:{type:{control:"select",options:["text","password","email","number","search","tel","url"],description:"The type of input field"},disabled:{control:"boolean",description:"When true, prevents user interaction"},placeholder:{control:"text",description:"Placeholder text shown when input is empty"}}},s={args:{placeholder:"Enter text here...",type:"text"}},t={render:()=>e.jsxs("div",{className:"grid w-full max-w-sm items-center gap-1.5",children:[e.jsx(a,{htmlFor:"email",children:"Email"}),e.jsx(r,{type:"email",id:"email",placeholder:"Enter your email"})]}),parameters:{docs:{description:{story:"Input paired with a label for better form accessibility."}}}},o={args:{placeholder:"Password",type:"password"},parameters:{docs:{description:{story:"Password input with masked characters."}}}},i={args:{placeholder:"name@example.com",type:"email"},parameters:{docs:{description:{story:"Email input with appropriate keyboard and validation."}}}},d={args:{placeholder:"12345",type:"number"},parameters:{docs:{description:{story:"Number input with numeric keyboard."}}}},n={args:{placeholder:"Search...",type:"search"},parameters:{docs:{description:{story:"Search input with search-specific keyboard features."}}}},p={args:{placeholder:"Disabled input",disabled:!0},parameters:{docs:{description:{story:"Disabled input that cannot be interacted with."}}}},c={render:()=>e.jsxs("div",{className:"w-[350px] space-y-4 p-6 rounded-lg glass-panel",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsx(a,{htmlFor:"username",children:"Username"}),e.jsx(r,{id:"username",placeholder:"johndoe"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx(a,{htmlFor:"email",children:"Email"}),e.jsx(r,{id:"email",type:"email",placeholder:"john@example.com"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx(a,{htmlFor:"password",children:"Password"}),e.jsx(r,{id:"password",type:"password"})]}),e.jsx(_,{className:"w-full",children:"Create Account"})]}),parameters:{backgrounds:{default:"gradient"},docs:{description:{story:"Input fields in a form with glassmorphism styling."}}}},l={render:()=>e.jsxs("div",{className:"w-full max-w-sm space-y-4",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsx(a,{htmlFor:"dark-input",children:"Username"}),e.jsx(r,{id:"dark-input",placeholder:"Enter username"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx(a,{htmlFor:"dark-password",children:"Password"}),e.jsx(r,{id:"dark-password",type:"password",placeholder:"Enter password"})]})]}),parameters:{backgrounds:{default:"dark"},docs:{description:{story:"Input fields in dark mode with glassmorphism effect."}}}};var m,u,h;s.parameters={...s.parameters,docs:{...(m=s.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    placeholder: 'Enter text here...',
    type: 'text'
  }
}`,...(h=(u=s.parameters)==null?void 0:u.docs)==null?void 0:h.source}}};var y,w,b;t.parameters={...t.parameters,docs:{...(y=t.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: () => <div className="grid w-full max-w-sm items-center gap-1.5">\r
      <Label htmlFor="email">Email</Label>\r
      <Input type="email" id="email" placeholder="Enter your email" />\r
    </div>,
  parameters: {
    docs: {
      description: {
        story: 'Input paired with a label for better form accessibility.'
      }
    }
  }
}`,...(b=(w=t.parameters)==null?void 0:w.docs)==null?void 0:b.source}}};var g,x,f;o.parameters={...o.parameters,docs:{...(g=o.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    placeholder: 'Password',
    type: 'password'
  },
  parameters: {
    docs: {
      description: {
        story: 'Password input with masked characters.'
      }
    }
  }
}`,...(f=(x=o.parameters)==null?void 0:x.docs)==null?void 0:f.source}}};var v,j,k;i.parameters={...i.parameters,docs:{...(v=i.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    placeholder: 'name@example.com',
    type: 'email'
  },
  parameters: {
    docs: {
      description: {
        story: 'Email input with appropriate keyboard and validation.'
      }
    }
  }
}`,...(k=(j=i.parameters)==null?void 0:j.docs)==null?void 0:k.source}}};var N,E,I;d.parameters={...d.parameters,docs:{...(N=d.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    placeholder: '12345',
    type: 'number'
  },
  parameters: {
    docs: {
      description: {
        story: 'Number input with numeric keyboard.'
      }
    }
  }
}`,...(I=(E=d.parameters)==null?void 0:E.docs)==null?void 0:I.source}}};var L,F,S;n.parameters={...n.parameters,docs:{...(L=n.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    placeholder: 'Search...',
    type: 'search'
  },
  parameters: {
    docs: {
      description: {
        story: 'Search input with search-specific keyboard features.'
      }
    }
  }
}`,...(S=(F=n.parameters)==null?void 0:F.docs)==null?void 0:S.source}}};var P,D,U;p.parameters={...p.parameters,docs:{...(P=p.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    placeholder: 'Disabled input',
    disabled: true
  },
  parameters: {
    docs: {
      description: {
        story: 'Disabled input that cannot be interacted with.'
      }
    }
  }
}`,...(U=(D=p.parameters)==null?void 0:D.docs)==null?void 0:U.source}}};var B,A,W;c.parameters={...c.parameters,docs:{...(B=c.parameters)==null?void 0:B.docs,source:{originalSource:`{
  render: () => <div className="w-[350px] space-y-4 p-6 rounded-lg glass-panel">\r
      <div className="space-y-2">\r
        <Label htmlFor="username">Username</Label>\r
        <Input id="username" placeholder="johndoe" />\r
      </div>\r
      <div className="space-y-2">\r
        <Label htmlFor="email">Email</Label>\r
        <Input id="email" type="email" placeholder="john@example.com" />\r
      </div>\r
      <div className="space-y-2">\r
        <Label htmlFor="password">Password</Label>\r
        <Input id="password" type="password" />\r
      </div>\r
      <Button className="w-full">Create Account</Button>\r
    </div>,
  parameters: {
    backgrounds: {
      default: 'gradient'
    },
    docs: {
      description: {
        story: 'Input fields in a form with glassmorphism styling.'
      }
    }
  }
}`,...(W=(A=c.parameters)==null?void 0:A.docs)==null?void 0:W.source}}};var C,M,T;l.parameters={...l.parameters,docs:{...(C=l.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: () => <div className="w-full max-w-sm space-y-4">\r
      <div className="space-y-2">\r
        <Label htmlFor="dark-input">Username</Label>\r
        <Input id="dark-input" placeholder="Enter username" />\r
      </div>\r
      <div className="space-y-2">\r
        <Label htmlFor="dark-password">Password</Label>\r
        <Input id="dark-password" type="password" placeholder="Enter password" />\r
      </div>\r
    </div>,
  parameters: {
    backgrounds: {
      default: 'dark'
    },
    docs: {
      description: {
        story: 'Input fields in dark mode with glassmorphism effect.'
      }
    }
  }
}`,...(T=(M=l.parameters)==null?void 0:M.docs)==null?void 0:T.source}}};const ee=["Default","WithLabel","Password","Email","Number","Search","Disabled","FormExample","DarkMode"];export{l as DarkMode,s as Default,p as Disabled,i as Email,c as FormExample,d as Number,o as Password,n as Search,t as WithLabel,ee as __namedExportsOrder,$ as default};
