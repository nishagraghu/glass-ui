import{F as a}from"./iframe-BDz24H4m.js";import{A as r,b as e,a as s}from"./avatar-B6NwIJ9Z.js";import"./preload-helper-C1FmrZbK.js";import"./index-Cvcu6ybi.js";import"./index-BtZ9HLFn.js";import"./index-BCiTUjQu.js";import"./index-cC32bGNE.js";import"./index-aFKaVgUN.js";import"./index-BBBE57uZ.js";import"./index-cB7CKKJ6.js";import"./index-BpMJeh0a.js";import"./utils-DclmTqRz.js";import"./motion-DWBjWrEX.js";const K={title:"UI/Avatar",component:r,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{className:{control:"text",description:"Additional CSS classes"}}},t={render:()=>a.jsxs(r,{children:[a.jsx(e,{src:"https://github.com/shadcn.png",alt:"@shadcn"}),a.jsx(s,{children:"CN"})]}),parameters:{docs:{description:{story:"Avatar with image and fallback text."}}}},c={render:()=>a.jsxs(r,{children:[a.jsx(e,{src:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",alt:"Jane Doe"}),a.jsx(s,{children:"JD"})]}),parameters:{docs:{description:{story:"Avatar displaying a user profile image."}}}},o={render:()=>a.jsxs(r,{children:[a.jsx(e,{src:"/broken-image.jpg",alt:"@johndoe"}),a.jsx(s,{children:"JD"})]}),parameters:{docs:{description:{story:"Avatar showing fallback when image fails to load."}}}},l={render:()=>a.jsxs("div",{className:"flex items-center gap-4",children:[a.jsxs(r,{className:"h-8 w-8",children:[a.jsx(e,{src:"https://github.com/shadcn.png",alt:"@shadcn"}),a.jsx(s,{className:"text-xs",children:"CN"})]}),a.jsxs(r,{className:"h-10 w-10",children:[a.jsx(e,{src:"https://github.com/shadcn.png",alt:"@shadcn"}),a.jsx(s,{children:"CN"})]}),a.jsxs(r,{className:"h-12 w-12",children:[a.jsx(e,{src:"https://github.com/shadcn.png",alt:"@shadcn"}),a.jsx(s,{className:"text-lg",children:"CN"})]}),a.jsxs(r,{className:"h-16 w-16",children:[a.jsx(e,{src:"https://github.com/shadcn.png",alt:"@shadcn"}),a.jsx(s,{className:"text-xl",children:"CN"})]})]}),parameters:{docs:{description:{story:"Avatar in various sizes: small (32px), default (40px), large (48px), and extra large (64px)."}}}},d={render:()=>a.jsxs("div",{className:"flex -space-x-2",children:[a.jsxs(r,{className:"border-2 border-background",children:[a.jsx(e,{src:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",alt:"User 1"}),a.jsx(s,{children:"U1"})]}),a.jsxs(r,{className:"border-2 border-background",children:[a.jsx(e,{src:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",alt:"User 2"}),a.jsx(s,{children:"U2"})]}),a.jsxs(r,{className:"border-2 border-background",children:[a.jsx(e,{src:"https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop&crop=face",alt:"User 3"}),a.jsx(s,{children:"U3"})]}),a.jsx(r,{className:"border-2 border-background",children:a.jsx(s,{className:"bg-muted text-muted-foreground text-xs",children:"+5"})})]}),parameters:{docs:{description:{story:"Avatar group with overlapping avatars, commonly used to show team members or participants."}}}},n={render:()=>a.jsxs(r,{children:[a.jsx(e,{src:"https://github.com/shadcn.png",alt:"@shadcn"}),a.jsx(s,{children:"CN"})]}),parameters:{backgrounds:{default:"dark"}}},p={render:()=>a.jsxs("div",{className:"flex gap-4 p-6 rounded-lg",style:{background:"linear-gradient(135deg, #667eea 0%, #764ba2 100%)"},children:[a.jsxs(r,{children:[a.jsx(e,{src:"https://github.com/shadcn.png",alt:"@shadcn"}),a.jsx(s,{children:"CN"})]}),a.jsxs(r,{children:[a.jsx(e,{src:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",alt:"Jane"}),a.jsx(s,{children:"JD"})]}),a.jsx(r,{children:a.jsx(s,{children:"AB"})})]}),parameters:{docs:{description:{story:"Avatars with glassmorphism effect on gradient background."}}}};var i,m,h;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
  render: () => <Avatar>\r
      <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />\r
      <AvatarFallback>CN</AvatarFallback>\r
    </Avatar>,
  parameters: {
    docs: {
      description: {
        story: 'Avatar with image and fallback text.'
      }
    }
  }
}`,...(h=(m=t.parameters)==null?void 0:m.docs)==null?void 0:h.source}}};var g,b,v;c.parameters={...c.parameters,docs:{...(g=c.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: () => <Avatar>\r
      <AvatarImage src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face" alt="Jane Doe" />\r
      <AvatarFallback>JD</AvatarFallback>\r
    </Avatar>,
  parameters: {
    docs: {
      description: {
        story: 'Avatar displaying a user profile image.'
      }
    }
  }
}`,...(v=(b=c.parameters)==null?void 0:b.docs)==null?void 0:v.source}}};var A,u,x;o.parameters={...o.parameters,docs:{...(A=o.parameters)==null?void 0:A.docs,source:{originalSource:`{
  render: () => <Avatar>\r
      <AvatarImage src="/broken-image.jpg" alt="@johndoe" />\r
      <AvatarFallback>JD</AvatarFallback>\r
    </Avatar>,
  parameters: {
    docs: {
      description: {
        story: 'Avatar showing fallback when image fails to load.'
      }
    }
  }
}`,...(x=(u=o.parameters)==null?void 0:u.docs)==null?void 0:x.source}}};var f,k,j;l.parameters={...l.parameters,docs:{...(f=l.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: () => <div className="flex items-center gap-4">\r
      <Avatar className="h-8 w-8">\r
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />\r
        <AvatarFallback className="text-xs">CN</AvatarFallback>\r
      </Avatar>\r
      <Avatar className="h-10 w-10">\r
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />\r
        <AvatarFallback>CN</AvatarFallback>\r
      </Avatar>\r
      <Avatar className="h-12 w-12">\r
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />\r
        <AvatarFallback className="text-lg">CN</AvatarFallback>\r
      </Avatar>\r
      <Avatar className="h-16 w-16">\r
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />\r
        <AvatarFallback className="text-xl">CN</AvatarFallback>\r
      </Avatar>\r
    </div>,
  parameters: {
    docs: {
      description: {
        story: 'Avatar in various sizes: small (32px), default (40px), large (48px), and extra large (64px).'
      }
    }
  }
}`,...(j=(k=l.parameters)==null?void 0:k.docs)==null?void 0:j.source}}};var N,F,w;d.parameters={...d.parameters,docs:{...(N=d.parameters)==null?void 0:N.docs,source:{originalSource:`{
  render: () => <div className="flex -space-x-2">\r
      <Avatar className="border-2 border-background">\r
        <AvatarImage src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face" alt="User 1" />\r
        <AvatarFallback>U1</AvatarFallback>\r
      </Avatar>\r
      <Avatar className="border-2 border-background">\r
        <AvatarImage src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face" alt="User 2" />\r
        <AvatarFallback>U2</AvatarFallback>\r
      </Avatar>\r
      <Avatar className="border-2 border-background">\r
        <AvatarImage src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop&crop=face" alt="User 3" />\r
        <AvatarFallback>U3</AvatarFallback>\r
      </Avatar>\r
      <Avatar className="border-2 border-background">\r
        <AvatarFallback className="bg-muted text-muted-foreground text-xs">+5</AvatarFallback>\r
      </Avatar>\r
    </div>,
  parameters: {
    docs: {
      description: {
        story: 'Avatar group with overlapping avatars, commonly used to show team members or participants.'
      }
    }
  }
}`,...(w=(F=d.parameters)==null?void 0:F.docs)==null?void 0:w.source}}};var y,I,C;n.parameters={...n.parameters,docs:{...(y=n.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: () => <Avatar>\r
      <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />\r
      <AvatarFallback>CN</AvatarFallback>\r
    </Avatar>,
  parameters: {
    backgrounds: {
      default: 'dark'
    }
  }
}`,...(C=(I=n.parameters)==null?void 0:I.docs)==null?void 0:C.source}}};var U,D,S;p.parameters={...p.parameters,docs:{...(U=p.parameters)==null?void 0:U.docs,source:{originalSource:`{
  render: () => <div className="flex gap-4 p-6 rounded-lg" style={{
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  }}>\r
      <Avatar>\r
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />\r
        <AvatarFallback>CN</AvatarFallback>\r
      </Avatar>\r
      <Avatar>\r
        <AvatarImage src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face" alt="Jane" />\r
        <AvatarFallback>JD</AvatarFallback>\r
      </Avatar>\r
      <Avatar>\r
        <AvatarFallback>AB</AvatarFallback>\r
      </Avatar>\r
    </div>,
  parameters: {
    docs: {
      description: {
        story: 'Avatars with glassmorphism effect on gradient background.'
      }
    }
  }
}`,...(S=(D=p.parameters)==null?void 0:D.docs)==null?void 0:S.source}}};const L=["Default","WithImage","Fallback","Sizes","Group","DarkMode","GlassEffect"];export{n as DarkMode,t as Default,o as Fallback,p as GlassEffect,d as Group,l as Sizes,c as WithImage,L as __namedExportsOrder,K as default};
