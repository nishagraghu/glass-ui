import{F as e}from"./iframe-BDz24H4m.js";import{C as s}from"./checkbox-BcWwFGZD.js";import{L as r}from"./label-CPSPGFeC.js";import"./preload-helper-C1FmrZbK.js";import"./index-cB7CKKJ6.js";import"./index-B2vjtv8R.js";import"./index-BCiTUjQu.js";import"./index-GqBJ5SN_.js";import"./index-Cjm2wJKe.js";import"./index-BvGHiryW.js";import"./index-aFKaVgUN.js";import"./utils-DclmTqRz.js";import"./motion-DWBjWrEX.js";import"./check-RaRK1Hj9.js";import"./createLucideIcon-C_Ro6Ey0.js";import"./index-cC32bGNE.js";import"./index-BBBE57uZ.js";import"./index-DQHfBcw3.js";const X={title:"UI/Checkbox",component:s,parameters:{layout:"centered",docs:{description:{component:"A checkbox component with glassmorphism styling. Built on Radix UI primitives for accessibility."}}},tags:["autodocs"],argTypes:{disabled:{control:"boolean",description:"When true, prevents user interaction"},checked:{control:"boolean",description:"The controlled checked state of the checkbox"},onCheckedChange:{action:"checked changed",description:"Event handler called when the checked state changes"}}},c={args:{},render:a=>e.jsxs("div",{className:"flex items-center space-x-2",children:[e.jsx(s,{id:"terms",...a}),e.jsx(r,{htmlFor:"terms",className:"cursor-pointer",children:"Accept terms and conditions"})]}),parameters:{docs:{description:{story:"Basic checkbox with label."}}}},t={args:{checked:!0},render:a=>e.jsxs("div",{className:"flex items-center space-x-2",children:[e.jsx(s,{id:"checked",...a}),e.jsx(r,{htmlFor:"checked",className:"cursor-pointer",children:"Checked checkbox"})]}),parameters:{docs:{description:{story:"Checkbox in checked state."}}}},o={args:{disabled:!0},render:a=>e.jsxs("div",{className:"flex items-center space-x-2",children:[e.jsx(s,{id:"disabled",...a}),e.jsx(r,{htmlFor:"disabled",className:"cursor-not-allowed opacity-70",children:"Disabled checkbox"})]}),parameters:{docs:{description:{story:"Disabled checkbox that cannot be interacted with."}}}},i={args:{disabled:!0,checked:!0},render:a=>e.jsxs("div",{className:"flex items-center space-x-2",children:[e.jsx(s,{id:"disabled-checked",...a}),e.jsx(r,{htmlFor:"disabled-checked",className:"cursor-not-allowed opacity-70",children:"Disabled checked checkbox"})]}),parameters:{docs:{description:{story:"Disabled checkbox in checked state."}}}},d={render:()=>e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center space-x-2",children:[e.jsx(s,{id:"item1"}),e.jsx(r,{htmlFor:"item1",className:"cursor-pointer",children:"Enable notifications"})]}),e.jsxs("div",{className:"flex items-center space-x-2",children:[e.jsx(s,{id:"item2",defaultChecked:!0}),e.jsx(r,{htmlFor:"item2",className:"cursor-pointer",children:"Send marketing emails"})]}),e.jsxs("div",{className:"flex items-center space-x-2",children:[e.jsx(s,{id:"item3"}),e.jsx(r,{htmlFor:"item3",className:"cursor-pointer",children:"Share usage data"})]}),e.jsxs("div",{className:"flex items-center space-x-2",children:[e.jsx(s,{id:"item4",disabled:!0}),e.jsx(r,{htmlFor:"item4",className:"cursor-not-allowed opacity-70",children:"Beta features (coming soon)"})]})]}),parameters:{docs:{description:{story:"Group of checkboxes for settings/preferences."}}}},l={render:()=>e.jsxs("div",{className:"p-6 rounded-xl space-y-4",style:{background:"linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)"},children:[e.jsxs("div",{className:"flex items-center space-x-2",children:[e.jsx(s,{id:"glass1",className:"border-white/40 data-[state=checked]:bg-white data-[state=checked]:text-primary"}),e.jsx(r,{htmlFor:"glass1",className:"cursor-pointer text-white",children:"Glass checkbox option 1"})]}),e.jsxs("div",{className:"flex items-center space-x-2",children:[e.jsx(s,{id:"glass2",defaultChecked:!0,className:"border-white/40 data-[state=checked]:bg-white data-[state=checked]:text-primary"}),e.jsx(r,{htmlFor:"glass2",className:"cursor-pointer text-white",children:"Glass checkbox option 2"})]})]}),parameters:{docs:{description:{story:"Checkbox with custom styling for glassmorphism backgrounds."}}}},m={render:()=>e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center space-x-2",children:[e.jsx(s,{id:"dark1"}),e.jsx(r,{htmlFor:"dark1",className:"cursor-pointer",children:"Default checkbox"})]}),e.jsxs("div",{className:"flex items-center space-x-2",children:[e.jsx(s,{id:"dark2",defaultChecked:!0}),e.jsx(r,{htmlFor:"dark2",className:"cursor-pointer",children:"Checked checkbox"})]}),e.jsxs("div",{className:"flex items-center space-x-2",children:[e.jsx(s,{id:"dark3",disabled:!0}),e.jsx(r,{htmlFor:"dark3",className:"cursor-not-allowed opacity-70",children:"Disabled checkbox"})]})]}),parameters:{backgrounds:{default:"dark"},docs:{description:{story:"Checkboxes in dark mode."}}}};var n,h,p;c.parameters={...c.parameters,docs:{...(n=c.parameters)==null?void 0:n.docs,source:{originalSource:`{
  args: {},
  render: args => <div className="flex items-center space-x-2">\r
      <Checkbox id="terms" {...args} />\r
      <Label htmlFor="terms" className="cursor-pointer">\r
        Accept terms and conditions\r
      </Label>\r
    </div>,
  parameters: {
    docs: {
      description: {
        story: 'Basic checkbox with label.'
      }
    }
  }
}`,...(p=(h=c.parameters)==null?void 0:h.docs)==null?void 0:p.source}}};var x,b,k;t.parameters={...t.parameters,docs:{...(x=t.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    checked: true
  },
  render: args => <div className="flex items-center space-x-2">\r
      <Checkbox id="checked" {...args} />\r
      <Label htmlFor="checked" className="cursor-pointer">\r
        Checked checkbox\r
      </Label>\r
    </div>,
  parameters: {
    docs: {
      description: {
        story: 'Checkbox in checked state.'
      }
    }
  }
}`,...(k=(b=t.parameters)==null?void 0:b.docs)==null?void 0:k.source}}};var u,f,g;o.parameters={...o.parameters,docs:{...(u=o.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    disabled: true
  },
  render: args => <div className="flex items-center space-x-2">\r
      <Checkbox id="disabled" {...args} />\r
      <Label htmlFor="disabled" className="cursor-not-allowed opacity-70">\r
        Disabled checkbox\r
      </Label>\r
    </div>,
  parameters: {
    docs: {
      description: {
        story: 'Disabled checkbox that cannot be interacted with.'
      }
    }
  }
}`,...(g=(f=o.parameters)==null?void 0:f.docs)==null?void 0:g.source}}};var N,v,j;i.parameters={...i.parameters,docs:{...(N=i.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    disabled: true,
    checked: true
  },
  render: args => <div className="flex items-center space-x-2">\r
      <Checkbox id="disabled-checked" {...args} />\r
      <Label htmlFor="disabled-checked" className="cursor-not-allowed opacity-70">\r
        Disabled checked checkbox\r
      </Label>\r
    </div>,
  parameters: {
    docs: {
      description: {
        story: 'Disabled checkbox in checked state.'
      }
    }
  }
}`,...(j=(v=i.parameters)==null?void 0:v.docs)==null?void 0:j.source}}};var y,C,w;d.parameters={...d.parameters,docs:{...(y=d.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: () => <div className="space-y-3">\r
      <div className="flex items-center space-x-2">\r
        <Checkbox id="item1" />\r
        <Label htmlFor="item1" className="cursor-pointer">Enable notifications</Label>\r
      </div>\r
      <div className="flex items-center space-x-2">\r
        <Checkbox id="item2" defaultChecked />\r
        <Label htmlFor="item2" className="cursor-pointer">Send marketing emails</Label>\r
      </div>\r
      <div className="flex items-center space-x-2">\r
        <Checkbox id="item3" />\r
        <Label htmlFor="item3" className="cursor-pointer">Share usage data</Label>\r
      </div>\r
      <div className="flex items-center space-x-2">\r
        <Checkbox id="item4" disabled />\r
        <Label htmlFor="item4" className="cursor-not-allowed opacity-70">Beta features (coming soon)</Label>\r
      </div>\r
    </div>,
  parameters: {
    docs: {
      description: {
        story: 'Group of checkboxes for settings/preferences.'
      }
    }
  }
}`,...(w=(C=d.parameters)==null?void 0:C.docs)==null?void 0:w.source}}};var L,F,D;l.parameters={...l.parameters,docs:{...(L=l.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: () => <div className="p-6 rounded-xl space-y-4" style={{
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)'
  }}>\r
      <div className="flex items-center space-x-2">\r
        <Checkbox id="glass1" className="border-white/40 data-[state=checked]:bg-white data-[state=checked]:text-primary" />\r
        <Label htmlFor="glass1" className="cursor-pointer text-white">Glass checkbox option 1</Label>\r
      </div>\r
      <div className="flex items-center space-x-2">\r
        <Checkbox id="glass2" defaultChecked className="border-white/40 data-[state=checked]:bg-white data-[state=checked]:text-primary" />\r
        <Label htmlFor="glass2" className="cursor-pointer text-white">Glass checkbox option 2</Label>\r
      </div>\r
    </div>,
  parameters: {
    docs: {
      description: {
        story: 'Checkbox with custom styling for glassmorphism backgrounds.'
      }
    }
  }
}`,...(D=(F=l.parameters)==null?void 0:F.docs)==null?void 0:D.source}}};var S,G,E;m.parameters={...m.parameters,docs:{...(S=m.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: () => <div className="space-y-3">\r
      <div className="flex items-center space-x-2">\r
        <Checkbox id="dark1" />\r
        <Label htmlFor="dark1" className="cursor-pointer">Default checkbox</Label>\r
      </div>\r
      <div className="flex items-center space-x-2">\r
        <Checkbox id="dark2" defaultChecked />\r
        <Label htmlFor="dark2" className="cursor-pointer">Checked checkbox</Label>\r
      </div>\r
      <div className="flex items-center space-x-2">\r
        <Checkbox id="dark3" disabled />\r
        <Label htmlFor="dark3" className="cursor-not-allowed opacity-70">Disabled checkbox</Label>\r
      </div>\r
    </div>,
  parameters: {
    backgrounds: {
      default: 'dark'
    },
    docs: {
      description: {
        story: 'Checkboxes in dark mode.'
      }
    }
  }
}`,...(E=(G=m.parameters)==null?void 0:G.docs)==null?void 0:E.source}}};const Y=["Default","Checked","Disabled","DisabledChecked","Group","GlassEffect","DarkMode"];export{t as Checked,m as DarkMode,c as Default,o as Disabled,i as DisabledChecked,l as GlassEffect,d as Group,Y as __namedExportsOrder,X as default};
