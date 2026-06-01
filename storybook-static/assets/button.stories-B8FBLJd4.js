import{F as r}from"./iframe-BDz24H4m.js";import{B as e,L as cr}from"./button-BRCsnH5s.js";import"./preload-helper-C1FmrZbK.js";import"./index-BBBE57uZ.js";import"./index-cB7CKKJ6.js";import"./index-DQHfBcw3.js";import"./utils-DclmTqRz.js";import"./motion-DWBjWrEX.js";import"./createLucideIcon-C_Ro6Ey0.js";const br={title:"UI/Button",component:e,parameters:{layout:"centered",docs:{description:{component:"A versatile button component with glassmorphism support. Features multiple variants, sizes, and a loading state."}}},tags:["autodocs"],argTypes:{variant:{control:"select",options:["default","destructive","outline","secondary","ghost","link","glass","glass-primary"],description:"The visual style variant of the button"},size:{control:"select",options:["default","sm","lg","icon"],description:"The size of the button"},loading:{control:"boolean",description:"When true, shows a loading spinner and disables the button"},asChild:{control:"boolean",description:"When true, renders the button as its child element"},disabled:{control:"boolean",description:"When true, prevents user interaction"}}},a={args:{children:"Button",variant:"default"}},t={args:{children:"Delete",variant:"destructive"},parameters:{docs:{description:{story:"Destructive variant for dangerous actions like delete."}}}},s={args:{children:"Outline",variant:"outline"},parameters:{docs:{description:{story:"Outline variant with transparent background and border."}}}},n={args:{children:"Secondary",variant:"secondary"},parameters:{docs:{description:{story:"Secondary variant for less prominent actions."}}}},o={args:{children:"Ghost",variant:"ghost"},parameters:{docs:{description:{story:"Ghost variant with no background until hover."}}}},i={args:{children:"Link Button",variant:"link"},parameters:{docs:{description:{story:"Link variant that looks like a text link."}}}},c={args:{children:"Glass Button",variant:"glass"},parameters:{backgrounds:{default:"gradient"},docs:{description:{story:"Glassmorphism variant with backdrop blur effect. Best viewed on gradient or image backgrounds."}}}},d={args:{children:"Primary Glass",variant:"glass-primary"},parameters:{backgrounds:{default:"gradient"},docs:{description:{story:"Primary glassmorphism variant with colored backdrop."}}}},l={args:{children:"Please wait",loading:!0},parameters:{docs:{description:{story:"Loading state with spinner animation."}}}},u={render:()=>r.jsxs("div",{className:"flex items-center gap-4",children:[r.jsx(e,{size:"sm",children:"Small"}),r.jsx(e,{size:"default",children:"Default"}),r.jsx(e,{size:"lg",children:"Large"})]}),parameters:{docs:{description:{story:"Button in different sizes."}}}},p={render:()=>r.jsx(e,{size:"icon",variant:"outline",children:r.jsx(cr,{className:"h-4 w-4 animate-spin"})}),parameters:{docs:{description:{story:"Icon-only button with square aspect ratio."}}}},m={render:()=>r.jsxs("div",{className:"flex flex-wrap gap-4 items-center justify-center max-w-2xl",children:[r.jsx(e,{variant:"default",children:"Default"}),r.jsx(e,{variant:"destructive",children:"Destructive"}),r.jsx(e,{variant:"outline",children:"Outline"}),r.jsx(e,{variant:"secondary",children:"Secondary"}),r.jsx(e,{variant:"ghost",children:"Ghost"}),r.jsx(e,{variant:"link",children:"Link"})]}),parameters:{docs:{description:{story:"All standard button variants displayed together."}}}},g={render:()=>r.jsxs("div",{className:"flex flex-wrap gap-4 items-center justify-center p-8 rounded-xl",style:{background:"linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)"},children:[r.jsx(e,{variant:"glass",children:"Glass"}),r.jsx(e,{variant:"glass-primary",children:"Glass Primary"}),r.jsx(e,{variant:"outline",className:"bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20",children:"Custom Glass"})]}),parameters:{docs:{description:{story:"Glassmorphism button variants on gradient background."}}}},h={args:{children:"Disabled",disabled:!0},parameters:{docs:{description:{story:"Disabled button state."}}}},v={render:()=>r.jsxs("div",{className:"flex flex-wrap gap-4",children:[r.jsx(e,{variant:"default",children:"Default"}),r.jsx(e,{variant:"destructive",children:"Destructive"}),r.jsx(e,{variant:"outline",children:"Outline"}),r.jsx(e,{variant:"secondary",children:"Secondary"}),r.jsx(e,{variant:"ghost",children:"Ghost"}),r.jsx(e,{variant:"glass",children:"Glass"})]}),parameters:{backgrounds:{default:"dark"},docs:{description:{story:"All button variants in dark mode."}}}};var y,b,f;a.parameters={...a.parameters,docs:{...(y=a.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    children: 'Button',
    variant: 'default'
  }
}`,...(f=(b=a.parameters)==null?void 0:b.docs)==null?void 0:f.source}}};var x,B,k;t.parameters={...t.parameters,docs:{...(x=t.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    children: 'Delete',
    variant: 'destructive'
  },
  parameters: {
    docs: {
      description: {
        story: 'Destructive variant for dangerous actions like delete.'
      }
    }
  }
}`,...(k=(B=t.parameters)==null?void 0:B.docs)==null?void 0:k.source}}};var w,G,j;s.parameters={...s.parameters,docs:{...(w=s.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    children: 'Outline',
    variant: 'outline'
  },
  parameters: {
    docs: {
      description: {
        story: 'Outline variant with transparent background and border.'
      }
    }
  }
}`,...(j=(G=s.parameters)==null?void 0:G.docs)==null?void 0:j.source}}};var S,D,L;n.parameters={...n.parameters,docs:{...(S=n.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    children: 'Secondary',
    variant: 'secondary'
  },
  parameters: {
    docs: {
      description: {
        story: 'Secondary variant for less prominent actions.'
      }
    }
  }
}`,...(L=(D=n.parameters)==null?void 0:D.docs)==null?void 0:L.source}}};var z,N,O;o.parameters={...o.parameters,docs:{...(z=o.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    children: 'Ghost',
    variant: 'ghost'
  },
  parameters: {
    docs: {
      description: {
        story: 'Ghost variant with no background until hover.'
      }
    }
  }
}`,...(O=(N=o.parameters)==null?void 0:N.docs)==null?void 0:O.source}}};var P,A,I;i.parameters={...i.parameters,docs:{...(P=i.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    children: 'Link Button',
    variant: 'link'
  },
  parameters: {
    docs: {
      description: {
        story: 'Link variant that looks like a text link.'
      }
    }
  }
}`,...(I=(A=i.parameters)==null?void 0:A.docs)==null?void 0:I.source}}};var C,V,T;c.parameters={...c.parameters,docs:{...(C=c.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    children: 'Glass Button',
    variant: 'glass'
  },
  parameters: {
    backgrounds: {
      default: 'gradient'
    },
    docs: {
      description: {
        story: 'Glassmorphism variant with backdrop blur effect. Best viewed on gradient or image backgrounds.'
      }
    }
  }
}`,...(T=(V=c.parameters)==null?void 0:V.docs)==null?void 0:T.source}}};var W,q,E;d.parameters={...d.parameters,docs:{...(W=d.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: {
    children: 'Primary Glass',
    variant: 'glass-primary'
  },
  parameters: {
    backgrounds: {
      default: 'gradient'
    },
    docs: {
      description: {
        story: 'Primary glassmorphism variant with colored backdrop.'
      }
    }
  }
}`,...(E=(q=d.parameters)==null?void 0:q.docs)==null?void 0:E.source}}};var F,M,_;l.parameters={...l.parameters,docs:{...(F=l.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    children: 'Please wait',
    loading: true
  },
  parameters: {
    docs: {
      description: {
        story: 'Loading state with spinner animation.'
      }
    }
  }
}`,...(_=(M=l.parameters)==null?void 0:M.docs)==null?void 0:_.source}}};var R,U,H;u.parameters={...u.parameters,docs:{...(R=u.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: () => <div className="flex items-center gap-4">\r
      <Button size="sm">Small</Button>\r
      <Button size="default">Default</Button>\r
      <Button size="lg">Large</Button>\r
    </div>,
  parameters: {
    docs: {
      description: {
        story: 'Button in different sizes.'
      }
    }
  }
}`,...(H=(U=u.parameters)==null?void 0:U.docs)==null?void 0:H.source}}};var J,K,Q;p.parameters={...p.parameters,docs:{...(J=p.parameters)==null?void 0:J.docs,source:{originalSource:`{
  render: () => <Button size="icon" variant="outline">\r
      <Loader2 className="h-4 w-4 animate-spin" />\r
    </Button>,
  parameters: {
    docs: {
      description: {
        story: 'Icon-only button with square aspect ratio.'
      }
    }
  }
}`,...(Q=(K=p.parameters)==null?void 0:K.docs)==null?void 0:Q.source}}};var X,Y,Z;m.parameters={...m.parameters,docs:{...(X=m.parameters)==null?void 0:X.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap gap-4 items-center justify-center max-w-2xl">\r
      <Button variant="default">Default</Button>\r
      <Button variant="destructive">Destructive</Button>\r
      <Button variant="outline">Outline</Button>\r
      <Button variant="secondary">Secondary</Button>\r
      <Button variant="ghost">Ghost</Button>\r
      <Button variant="link">Link</Button>\r
    </div>,
  parameters: {
    docs: {
      description: {
        story: 'All standard button variants displayed together.'
      }
    }
  }
}`,...(Z=(Y=m.parameters)==null?void 0:Y.docs)==null?void 0:Z.source}}};var $,rr,er;g.parameters={...g.parameters,docs:{...($=g.parameters)==null?void 0:$.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap gap-4 items-center justify-center p-8 rounded-xl" style={{
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)'
  }}>\r
      <Button variant="glass">Glass</Button>\r
      <Button variant="glass-primary">Glass Primary</Button>\r
      <Button variant="outline" className="bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20">Custom Glass</Button>\r
    </div>,
  parameters: {
    docs: {
      description: {
        story: 'Glassmorphism button variants on gradient background.'
      }
    }
  }
}`,...(er=(rr=g.parameters)==null?void 0:rr.docs)==null?void 0:er.source}}};var ar,tr,sr;h.parameters={...h.parameters,docs:{...(ar=h.parameters)==null?void 0:ar.docs,source:{originalSource:`{
  args: {
    children: 'Disabled',
    disabled: true
  },
  parameters: {
    docs: {
      description: {
        story: 'Disabled button state.'
      }
    }
  }
}`,...(sr=(tr=h.parameters)==null?void 0:tr.docs)==null?void 0:sr.source}}};var nr,or,ir;v.parameters={...v.parameters,docs:{...(nr=v.parameters)==null?void 0:nr.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap gap-4">\r
      <Button variant="default">Default</Button>\r
      <Button variant="destructive">Destructive</Button>\r
      <Button variant="outline">Outline</Button>\r
      <Button variant="secondary">Secondary</Button>\r
      <Button variant="ghost">Ghost</Button>\r
      <Button variant="glass">Glass</Button>\r
    </div>,
  parameters: {
    backgrounds: {
      default: 'dark'
    },
    docs: {
      description: {
        story: 'All button variants in dark mode.'
      }
    }
  }
}`,...(ir=(or=v.parameters)==null?void 0:or.docs)==null?void 0:ir.source}}};const fr=["Default","Destructive","Outline","Secondary","Ghost","Link","Glass","GlassPrimary","Loading","Sizes","Icon","AllVariants","GlassVariants","Disabled","DarkMode"];export{m as AllVariants,v as DarkMode,a as Default,t as Destructive,h as Disabled,o as Ghost,c as Glass,d as GlassPrimary,g as GlassVariants,p as Icon,i as Link,l as Loading,s as Outline,n as Secondary,u as Sizes,fr as __namedExportsOrder,br as default};
