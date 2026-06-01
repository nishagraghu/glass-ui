import{F as e}from"./iframe-BDz24H4m.js";import{D as o,g as i,b as t,e as l,f as n,c,d,a as A}from"./dialog-DbiSDh3a.js";import{B as r}from"./button-BRCsnH5s.js";import{I as a}from"./input-C_EAT2g1.js";import{L as s}from"./label-CPSPGFeC.js";import"./preload-helper-C1FmrZbK.js";import"./index-CgZ3Q6LK.js";import"./index-B2vjtv8R.js";import"./index-BCiTUjQu.js";import"./index-cB7CKKJ6.js";import"./index-BaxtJhVv.js";import"./index-DwRPqxNB.js";import"./index-aFKaVgUN.js";import"./index-BtZ9HLFn.js";import"./index-mSzgyFlX.js";import"./index-0NPBc0yh.js";import"./index-BvGHiryW.js";import"./utils-DclmTqRz.js";import"./motion-DWBjWrEX.js";import"./x-CllBBB4U.js";import"./createLucideIcon-C_Ro6Ey0.js";import"./index-BBBE57uZ.js";import"./index-DQHfBcw3.js";import"./index-cC32bGNE.js";const ae={title:"UI/Dialog",component:o,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{open:{control:"boolean",description:"The controlled open state of the dialog"},onOpenChange:{action:"open changed",description:"Event handler called when the open state changes"}}},g={render:()=>e.jsxs(o,{children:[e.jsx(i,{asChild:!0,children:e.jsx(r,{variant:"outline",children:"Open Dialog"})}),e.jsxs(t,{className:"sm:max-w-[425px]",glass:!0,children:[e.jsxs(l,{children:[e.jsx(n,{children:"Edit profile"}),e.jsx(c,{children:"Make changes to your profile here. Click save when you're done."})]}),e.jsxs("div",{className:"grid gap-4 py-4",children:[e.jsxs("div",{className:"grid grid-cols-4 items-center gap-4",children:[e.jsx(s,{htmlFor:"name",className:"text-right",children:"Name"}),e.jsx(a,{id:"name",value:"Pedro Duarte",className:"col-span-3"})]}),e.jsxs("div",{className:"grid grid-cols-4 items-center gap-4",children:[e.jsx(s,{htmlFor:"username",className:"text-right",children:"Username"}),e.jsx(a,{id:"username",value:"@peduarte",className:"col-span-3"})]})]}),e.jsx(d,{children:e.jsx(r,{type:"submit",children:"Save changes"})})]})]}),parameters:{docs:{description:{story:"Basic dialog with form fields and save action."}}}},p={render:()=>e.jsxs(o,{children:[e.jsx(i,{asChild:!0,children:e.jsx(r,{variant:"destructive",children:"Delete Account"})}),e.jsxs(t,{className:"sm:max-w-[425px]",children:[e.jsxs(l,{children:[e.jsx(n,{children:"Are you absolutely sure?"}),e.jsx(c,{children:"This action cannot be undone. This will permanently delete your account and remove your data from our servers."})]}),e.jsxs(d,{children:[e.jsx(A,{asChild:!0,children:e.jsx(r,{variant:"outline",children:"Cancel"})}),e.jsx(r,{variant:"destructive",children:"Delete Account"})]})]})]}),parameters:{docs:{description:{story:"Alert dialog for destructive actions with cancel and confirm buttons."}}}},m={render:()=>e.jsxs(o,{children:[e.jsx(i,{asChild:!0,children:e.jsx(r,{variant:"glass",children:"Open Glass Dialog"})}),e.jsxs(t,{className:"sm:max-w-[425px]",children:[e.jsxs(l,{children:[e.jsx(n,{children:"Glassmorphism Dialog"}),e.jsx(c,{children:"This dialog features glassmorphism styling with backdrop blur effects."})]}),e.jsx("div",{className:"py-4",children:e.jsx("p",{className:"text-sm text-muted-foreground",children:"The overlay uses a blurred background, and the content has a translucent glass panel effect that works beautifully on any backdrop."})}),e.jsxs(d,{children:[e.jsx(A,{asChild:!0,children:e.jsx(r,{variant:"outline",children:"Close"})}),e.jsx(r,{variant:"glass-primary",children:"Got it"})]})]})]}),parameters:{backgrounds:{default:"gradient"},docs:{description:{story:"Dialog with glassmorphism styling on a gradient background."}}}},u={render:()=>e.jsxs(o,{children:[e.jsx(i,{asChild:!0,children:e.jsx(r,{children:"Open Large Dialog"})}),e.jsxs(t,{className:"sm:max-w-[600px]",children:[e.jsxs(l,{children:[e.jsx(n,{children:"Project Settings"}),e.jsx(c,{children:"Configure your project settings and preferences."})]}),e.jsxs("div",{className:"grid gap-4 py-4",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsx(s,{htmlFor:"project-name",children:"Project Name"}),e.jsx(a,{id:"project-name",placeholder:"My Awesome Project"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx(s,{htmlFor:"description",children:"Description"}),e.jsx(a,{id:"description",placeholder:"Brief description of your project"})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-4",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsx(s,{htmlFor:"category",children:"Category"}),e.jsx(a,{id:"category",placeholder:"e.g. Web App"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx(s,{htmlFor:"tags",children:"Tags"}),e.jsx(a,{id:"tags",placeholder:"react, typescript"})]})]})]}),e.jsxs(d,{children:[e.jsx(r,{variant:"outline",children:"Cancel"}),e.jsx(r,{children:"Save Settings"})]})]})]}),parameters:{docs:{description:{story:"Larger dialog for more complex forms with multiple fields."}}}},h={render:()=>e.jsxs(o,{children:[e.jsx(i,{asChild:!0,children:e.jsx(r,{variant:"outline",children:"Open Dialog"})}),e.jsxs(t,{className:"sm:max-w-[425px]",children:[e.jsxs(l,{children:[e.jsx(n,{children:"Dark Mode Dialog"}),e.jsx(c,{children:"This dialog adapts to dark mode themes automatically."})]}),e.jsx("div",{className:"py-4",children:e.jsx("p",{className:"text-sm text-muted-foreground",children:"The glassmorphism effect adjusts for dark backgrounds with appropriate opacity and border colors."})}),e.jsx(d,{children:e.jsx(r,{children:"Close"})})]})]}),parameters:{backgrounds:{default:"dark"}}};var D,x,j;g.parameters={...g.parameters,docs:{...(D=g.parameters)==null?void 0:D.docs,source:{originalSource:`{
  render: () => <Dialog>\r
      <DialogTrigger asChild>\r
        <Button variant="outline">Open Dialog</Button>\r
      </DialogTrigger>\r
      <DialogContent className="sm:max-w-[425px]" glass>\r
        <DialogHeader>\r
          <DialogTitle>Edit profile</DialogTitle>\r
          <DialogDescription>\r
            Make changes to your profile here. Click save when you're done.\r
          </DialogDescription>\r
        </DialogHeader>\r
        <div className="grid gap-4 py-4">\r
          <div className="grid grid-cols-4 items-center gap-4">\r
            <Label htmlFor="name" className="text-right">\r
              Name\r
            </Label>\r
            <Input id="name" value="Pedro Duarte" className="col-span-3" />\r
          </div>\r
          <div className="grid grid-cols-4 items-center gap-4">\r
            <Label htmlFor="username" className="text-right">\r
              Username\r
            </Label>\r
            <Input id="username" value="@peduarte" className="col-span-3" />\r
          </div>\r
        </div>\r
        <DialogFooter>\r
          <Button type="submit">Save changes</Button>\r
        </DialogFooter>\r
      </DialogContent>\r
    </Dialog>,
  parameters: {
    docs: {
      description: {
        story: 'Basic dialog with form fields and save action.'
      }
    }
  }
}`,...(j=(x=g.parameters)==null?void 0:x.docs)==null?void 0:j.source}}};var v,y,f;p.parameters={...p.parameters,docs:{...(v=p.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: () => <Dialog>\r
      <DialogTrigger asChild>\r
        <Button variant="destructive">Delete Account</Button>\r
      </DialogTrigger>\r
      <DialogContent className="sm:max-w-[425px]">\r
        <DialogHeader>\r
          <DialogTitle>Are you absolutely sure?</DialogTitle>\r
          <DialogDescription>\r
            This action cannot be undone. This will permanently delete your account\r
            and remove your data from our servers.\r
          </DialogDescription>\r
        </DialogHeader>\r
        <DialogFooter>\r
          <DialogClose asChild>\r
            <Button variant="outline">Cancel</Button>\r
          </DialogClose>\r
          <Button variant="destructive">Delete Account</Button>\r
        </DialogFooter>\r
      </DialogContent>\r
    </Dialog>,
  parameters: {
    docs: {
      description: {
        story: 'Alert dialog for destructive actions with cancel and confirm buttons.'
      }
    }
  }
}`,...(f=(y=p.parameters)==null?void 0:y.docs)==null?void 0:f.source}}};var N,b,C;m.parameters={...m.parameters,docs:{...(N=m.parameters)==null?void 0:N.docs,source:{originalSource:`{
  render: () => <Dialog>\r
      <DialogTrigger asChild>\r
        <Button variant="glass">Open Glass Dialog</Button>\r
      </DialogTrigger>\r
      <DialogContent className="sm:max-w-[425px]">\r
        <DialogHeader>\r
          <DialogTitle>Glassmorphism Dialog</DialogTitle>\r
          <DialogDescription>\r
            This dialog features glassmorphism styling with backdrop blur effects.\r
          </DialogDescription>\r
        </DialogHeader>\r
        <div className="py-4">\r
          <p className="text-sm text-muted-foreground">\r
            The overlay uses a blurred background, and the content has a translucent\r
            glass panel effect that works beautifully on any backdrop.\r
          </p>\r
        </div>\r
        <DialogFooter>\r
          <DialogClose asChild>\r
            <Button variant="outline">Close</Button>\r
          </DialogClose>\r
          <Button variant="glass-primary">Got it</Button>\r
        </DialogFooter>\r
      </DialogContent>\r
    </Dialog>,
  parameters: {
    backgrounds: {
      default: 'gradient'
    },
    docs: {
      description: {
        story: 'Dialog with glassmorphism styling on a gradient background.'
      }
    }
  }
}`,...(C=(b=m.parameters)==null?void 0:b.docs)==null?void 0:C.source}}};var T,B,w;u.parameters={...u.parameters,docs:{...(T=u.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: () => <Dialog>\r
      <DialogTrigger asChild>\r
        <Button>Open Large Dialog</Button>\r
      </DialogTrigger>\r
      <DialogContent className="sm:max-w-[600px]">\r
        <DialogHeader>\r
          <DialogTitle>Project Settings</DialogTitle>\r
          <DialogDescription>\r
            Configure your project settings and preferences.\r
          </DialogDescription>\r
        </DialogHeader>\r
        <div className="grid gap-4 py-4">\r
          <div className="space-y-2">\r
            <Label htmlFor="project-name">Project Name</Label>\r
            <Input id="project-name" placeholder="My Awesome Project" />\r
          </div>\r
          <div className="space-y-2">\r
            <Label htmlFor="description">Description</Label>\r
            <Input id="description" placeholder="Brief description of your project" />\r
          </div>\r
          <div className="grid grid-cols-2 gap-4">\r
            <div className="space-y-2">\r
              <Label htmlFor="category">Category</Label>\r
              <Input id="category" placeholder="e.g. Web App" />\r
            </div>\r
            <div className="space-y-2">\r
              <Label htmlFor="tags">Tags</Label>\r
              <Input id="tags" placeholder="react, typescript" />\r
            </div>\r
          </div>\r
        </div>\r
        <DialogFooter>\r
          <Button variant="outline">Cancel</Button>\r
          <Button>Save Settings</Button>\r
        </DialogFooter>\r
      </DialogContent>\r
    </Dialog>,
  parameters: {
    docs: {
      description: {
        story: 'Larger dialog for more complex forms with multiple fields.'
      }
    }
  }
}`,...(w=(B=u.parameters)==null?void 0:B.docs)==null?void 0:w.source}}};var k,F,L;h.parameters={...h.parameters,docs:{...(k=h.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: () => <Dialog>\r
      <DialogTrigger asChild>\r
        <Button variant="outline">Open Dialog</Button>\r
      </DialogTrigger>\r
      <DialogContent className="sm:max-w-[425px]">\r
        <DialogHeader>\r
          <DialogTitle>Dark Mode Dialog</DialogTitle>\r
          <DialogDescription>\r
            This dialog adapts to dark mode themes automatically.\r
          </DialogDescription>\r
        </DialogHeader>\r
        <div className="py-4">\r
          <p className="text-sm text-muted-foreground">\r
            The glassmorphism effect adjusts for dark backgrounds with appropriate\r
            opacity and border colors.\r
          </p>\r
        </div>\r
        <DialogFooter>\r
          <Button>Close</Button>\r
        </DialogFooter>\r
      </DialogContent>\r
    </Dialog>,
  parameters: {
    backgrounds: {
      default: 'dark'
    }
  }
}`,...(L=(F=h.parameters)==null?void 0:F.docs)==null?void 0:L.source}}};const se=["Default","AlertDialog","GlassDialog","LargeDialog","DarkMode"];export{p as AlertDialog,h as DarkMode,g as Default,m as GlassDialog,u as LargeDialog,se as __namedExportsOrder,ae as default};
