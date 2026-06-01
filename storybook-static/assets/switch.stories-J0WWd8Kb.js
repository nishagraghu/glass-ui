import{F as e}from"./iframe-BDz24H4m.js";import{S as s}from"./switch-BkM9oqmP.js";import{L as r}from"./label-CPSPGFeC.js";import"./preload-helper-C1FmrZbK.js";import"./index-B2vjtv8R.js";import"./index-BCiTUjQu.js";import"./index-cB7CKKJ6.js";import"./index-GqBJ5SN_.js";import"./index-Cjm2wJKe.js";import"./index-aFKaVgUN.js";import"./utils-DclmTqRz.js";import"./motion-DWBjWrEX.js";import"./index-cC32bGNE.js";import"./index-BBBE57uZ.js";import"./index-DQHfBcw3.js";const J={title:"UI/Switch",component:s,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{checked:{control:"boolean",description:"The controlled checked state of the switch"},disabled:{control:"boolean",description:"When true, prevents the user from interacting with the switch"},onCheckedChange:{action:"checked changed",description:"Event handler called when the checked state changes"}}},a={args:{"aria-label":"Toggle switch"}},t={args:{checked:!0,"aria-label":"Toggle switch"},parameters:{docs:{description:{story:"Switch in checked state with primary color background."}}}},i={render:()=>e.jsxs("div",{className:"flex items-center space-x-2",children:[e.jsx(s,{id:"airplane-mode"}),e.jsx(r,{htmlFor:"airplane-mode",children:"Airplane Mode"})]}),parameters:{docs:{description:{story:"Switch paired with a label for better accessibility and context."}}}},c={args:{disabled:!0,"aria-label":"Disabled switch"},parameters:{docs:{description:{story:"Disabled switch that cannot be interacted with."}}}},d={args:{disabled:!0,checked:!0,"aria-label":"Disabled checked switch"},parameters:{docs:{description:{story:"Disabled switch in checked state."}}}},o={render:()=>e.jsxs("div",{className:"w-[300px] space-y-4 p-4 rounded-lg glass-panel",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{className:"space-y-0.5",children:[e.jsx(r,{htmlFor:"notifications",children:"Push Notifications"}),e.jsx("p",{className:"text-sm text-muted-foreground",children:"Receive push notifications on your device"})]}),e.jsx(s,{id:"notifications"})]}),e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{className:"space-y-0.5",children:[e.jsx(r,{htmlFor:"marketing",children:"Marketing Emails"}),e.jsx("p",{className:"text-sm text-muted-foreground",children:"Receive emails about new products and features"})]}),e.jsx(s,{id:"marketing",defaultChecked:!0})]}),e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{className:"space-y-0.5",children:[e.jsx(r,{htmlFor:"security",children:"Security Alerts"}),e.jsx("p",{className:"text-sm text-muted-foreground",children:"Get notified about suspicious activity"})]}),e.jsx(s,{id:"security",defaultChecked:!0,disabled:!0})]})]}),parameters:{backgrounds:{default:"gradient"},docs:{description:{story:"Real-world example of switches used in a settings panel with glassmorphism styling."}}}},n={render:()=>e.jsxs("div",{className:"flex items-center space-x-2 p-4 rounded-lg",children:[e.jsx(s,{id:"dark-switch"}),e.jsx(r,{htmlFor:"dark-switch",children:"Dark Mode Toggle"})]}),parameters:{backgrounds:{default:"dark"}}};var l,m,p;a.parameters={...a.parameters,docs:{...(l=a.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Toggle switch'
  }
}`,...(p=(m=a.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var h,u,b;t.parameters={...t.parameters,docs:{...(h=t.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    checked: true,
    'aria-label': 'Toggle switch'
  },
  parameters: {
    docs: {
      description: {
        story: 'Switch in checked state with primary color background.'
      }
    }
  }
}`,...(b=(u=t.parameters)==null?void 0:u.docs)==null?void 0:b.source}}};var g,x,f;i.parameters={...i.parameters,docs:{...(g=i.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: () => <div className="flex items-center space-x-2">\r
      <Switch id="airplane-mode" />\r
      <Label htmlFor="airplane-mode">Airplane Mode</Label>\r
    </div>,
  parameters: {
    docs: {
      description: {
        story: 'Switch paired with a label for better accessibility and context.'
      }
    }
  }
}`,...(f=(x=i.parameters)==null?void 0:x.docs)==null?void 0:f.source}}};var w,k,y;c.parameters={...c.parameters,docs:{...(w=c.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    disabled: true,
    'aria-label': 'Disabled switch'
  },
  parameters: {
    docs: {
      description: {
        story: 'Disabled switch that cannot be interacted with.'
      }
    }
  }
}`,...(y=(k=c.parameters)==null?void 0:k.docs)==null?void 0:y.source}}};var v,j,N;d.parameters={...d.parameters,docs:{...(v=d.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    disabled: true,
    checked: true,
    'aria-label': 'Disabled checked switch'
  },
  parameters: {
    docs: {
      description: {
        story: 'Disabled switch in checked state.'
      }
    }
  }
}`,...(N=(j=d.parameters)==null?void 0:j.docs)==null?void 0:N.source}}};var S,D,L;o.parameters={...o.parameters,docs:{...(S=o.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: () => <div className="w-[300px] space-y-4 p-4 rounded-lg glass-panel">\r
      <div className="flex items-center justify-between">\r
        <div className="space-y-0.5">\r
          <Label htmlFor="notifications">Push Notifications</Label>\r
          <p className="text-sm text-muted-foreground">Receive push notifications on your device</p>\r
        </div>\r
        <Switch id="notifications" />\r
      </div>\r
      <div className="flex items-center justify-between">\r
        <div className="space-y-0.5">\r
          <Label htmlFor="marketing">Marketing Emails</Label>\r
          <p className="text-sm text-muted-foreground">Receive emails about new products and features</p>\r
        </div>\r
        <Switch id="marketing" defaultChecked />\r
      </div>\r
      <div className="flex items-center justify-between">\r
        <div className="space-y-0.5">\r
          <Label htmlFor="security">Security Alerts</Label>\r
          <p className="text-sm text-muted-foreground">Get notified about suspicious activity</p>\r
        </div>\r
        <Switch id="security" defaultChecked disabled />\r
      </div>\r
    </div>,
  parameters: {
    backgrounds: {
      default: 'gradient'
    },
    docs: {
      description: {
        story: 'Real-world example of switches used in a settings panel with glassmorphism styling.'
      }
    }
  }
}`,...(L=(D=o.parameters)==null?void 0:D.docs)==null?void 0:L.source}}};var F,C,M;n.parameters={...n.parameters,docs:{...(F=n.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: () => <div className="flex items-center space-x-2 p-4 rounded-lg">\r
      <Switch id="dark-switch" />\r
      <Label htmlFor="dark-switch">Dark Mode Toggle</Label>\r
    </div>,
  parameters: {
    backgrounds: {
      default: 'dark'
    }
  }
}`,...(M=(C=n.parameters)==null?void 0:C.docs)==null?void 0:M.source}}};const K=["Default","Checked","WithLabel","Disabled","DisabledChecked","FormExample","DarkMode"];export{t as Checked,n as DarkMode,a as Default,c as Disabled,d as DisabledChecked,o as FormExample,i as WithLabel,K as __namedExportsOrder,J as default};
