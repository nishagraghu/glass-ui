import{P as B,F as e}from"./iframe-BDz24H4m.js";import{R as te,b as de,C as ee,P as ne,a as ie,T as ce,D as me,O as ue}from"./index-CgZ3Q6LK.js";import{c as pe}from"./index-DQHfBcw3.js";import{a as h}from"./utils-DclmTqRz.js";import{m as re,c as M,s as he,f as xe}from"./motion-DWBjWrEX.js";import{X as Me}from"./x-CllBBB4U.js";import{B as a}from"./button-BRCsnH5s.js";import{I as w}from"./input-C_EAT2g1.js";import{L as k}from"./label-CPSPGFeC.js";import"./preload-helper-C1FmrZbK.js";import"./index-B2vjtv8R.js";import"./index-BCiTUjQu.js";import"./index-cB7CKKJ6.js";import"./index-BaxtJhVv.js";import"./index-DwRPqxNB.js";import"./index-aFKaVgUN.js";import"./index-BtZ9HLFn.js";import"./index-mSzgyFlX.js";import"./index-0NPBc0yh.js";import"./index-BvGHiryW.js";import"./createLucideIcon-C_Ro6Ey0.js";import"./index-BBBE57uZ.js";import"./index-cC32bGNE.js";const i=te,u=de,ge=ne,p=ee,F=B.forwardRef(({className:l,blur:r="sm",...o},x)=>{const T={none:"",sm:"backdrop-blur-sm",md:"backdrop-blur-md",lg:"backdrop-blur-xl"};return e.jsx(ue,{asChild:!0,ref:x,...o,children:e.jsx(re.div,{className:h("fixed inset-0 z-50 bg-black/60",T[r],l),variants:xe,initial:"hidden",animate:"visible"})})});F.displayName="ModalOverlay";const fe=pe("fixed z-50 grid gap-4 border shadow-lg sm:rounded-lg glass-panel",{variants:{size:{sm:"w-full max-w-sm",md:"w-full max-w-md",lg:"w-full max-w-lg",xl:"w-full max-w-xl","2xl":"w-full max-w-2xl","3xl":"w-full max-w-3xl","4xl":"w-full max-w-4xl",full:"w-[calc(100vw-2rem)] h-[calc(100vh-2rem)] max-w-none"},position:{center:"left-[50%] top-[50%] translate-x-[-50%] translate-y-[-50%]",top:"left-[50%] top-4 translate-x-[-50%]",bottom:"left-[50%] bottom-4 translate-x-[-50%]",left:"left-4 top-[50%] translate-y-[-50%]",right:"right-4 top-[50%] translate-y-[-50%]"}},defaultVariants:{size:"md",position:"center"}}),je={center:he,top:M.top,bottom:M.bottom,left:M.left,right:M.right},s=B.forwardRef(({className:l,children:r,size:o,position:x="center",hideClose:T=!1,glass:ae=!0,...le},oe)=>{const se=je[x??"center"];return e.jsxs(ge,{children:[e.jsx(F,{}),e.jsx(ie,{asChild:!0,ref:oe,...le,children:e.jsxs(re.div,{className:h(fe({size:o,position:x}),!ae&&"bg-background border-border backdrop-blur-none","p-6",l),variants:se,initial:"hidden",animate:"visible",children:[r,!T&&e.jsxs(ee,{className:"absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground",children:[e.jsx(Me,{className:"h-4 w-4"}),e.jsx("span",{className:"sr-only",children:"Close"})]})]})})]})});s.displayName="ModalContent";const t=({className:l,children:r,...o})=>e.jsx("div",{className:h("flex flex-col space-y-1.5 border-b border-border/40 pb-4",l),...o,children:r});t.displayName="ModalHeader";const d=B.forwardRef(({className:l,...r},o)=>e.jsx(ce,{ref:o,className:h("text-lg font-semibold leading-none tracking-tight",l),...r}));d.displayName="ModalTitle";const c=B.forwardRef(({className:l,...r},o)=>e.jsx(me,{ref:o,className:h("text-sm text-muted-foreground",l),...r}));c.displayName="ModalDescription";const m=({className:l,children:r,...o})=>e.jsx("div",{className:h("py-2",l),...o,children:r});m.displayName="ModalBody";const n=({className:l,children:r,...o})=>e.jsx("div",{className:h("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2 border-t border-border/40 pt-4",l),...o,children:r});n.displayName="ModalFooter";F.__docgenInfo={description:"",methods:[],displayName:"ModalOverlay",props:{blur:{required:!1,tsType:{name:"union",raw:'"none" | "sm" | "md" | "lg"',elements:[{name:"literal",value:'"none"'},{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'},{name:"literal",value:'"lg"'}]},description:"",defaultValue:{value:'"sm"',computed:!1}}}};s.__docgenInfo={description:"",methods:[],displayName:"ModalContent",props:{hideClose:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},glass:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"true",computed:!1}},position:{defaultValue:{value:'"center"',computed:!1},required:!1}},composes:["VariantProps"]};t.__docgenInfo={description:"",methods:[],displayName:"ModalHeader"};d.__docgenInfo={description:"",methods:[],displayName:"ModalTitle"};c.__docgenInfo={description:"",methods:[],displayName:"ModalDescription"};m.__docgenInfo={description:"",methods:[],displayName:"ModalBody"};n.__docgenInfo={description:"",methods:[],displayName:"ModalFooter"};const Re={title:"UI/Modal",component:i,parameters:{layout:"centered"},tags:["autodocs"]},g={render:()=>e.jsxs(i,{children:[e.jsx(u,{asChild:!0,children:e.jsx(a,{variant:"outline",children:"Open Modal"})}),e.jsxs(s,{size:"md",position:"center",children:[e.jsxs(t,{children:[e.jsx(d,{children:"Edit Profile"}),e.jsx(c,{children:"Update your account information. Click save when you're done."})]}),e.jsx(m,{children:e.jsxs("div",{className:"grid gap-4",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsx(k,{htmlFor:"name",children:"Name"}),e.jsx(w,{id:"name",defaultValue:"Jane Doe"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx(k,{htmlFor:"email",children:"Email"}),e.jsx(w,{id:"email",type:"email",defaultValue:"jane@example.com"})]})]})}),e.jsxs(n,{children:[e.jsx(p,{asChild:!0,children:e.jsx(a,{variant:"outline",children:"Cancel"})}),e.jsx(a,{children:"Save Changes"})]})]})]})},f={render:()=>{const l=["sm","md","lg","xl","2xl"];return e.jsx("div",{className:"flex flex-wrap gap-2",children:l.map(r=>e.jsxs(i,{children:[e.jsx(u,{asChild:!0,children:e.jsx(a,{variant:"outline",children:r})}),e.jsxs(s,{size:r,children:[e.jsxs(t,{children:[e.jsxs(d,{children:["Size: ",r]}),e.jsxs(c,{children:["This modal uses the ",e.jsx("code",{className:"text-xs bg-muted px-1 rounded",children:r})," size variant."]})]}),e.jsx(m,{children:e.jsx("p",{className:"text-sm text-muted-foreground",children:"Modals can be sized from sm to 4xl, plus a full-screen variant."})}),e.jsx(n,{children:e.jsx(p,{asChild:!0,children:e.jsx(a,{variant:"outline",children:"Close"})})})]})]},r))})}},j={render:()=>{const l=[{value:"center",label:"Center"},{value:"top",label:"Top"},{value:"bottom",label:"Bottom"},{value:"left",label:"Left"},{value:"right",label:"Right"}];return e.jsx("div",{className:"flex flex-wrap gap-2",children:l.map(({value:r,label:o})=>e.jsxs(i,{children:[e.jsx(u,{asChild:!0,children:e.jsx(a,{variant:"outline",children:o})}),e.jsxs(s,{size:"sm",position:r,children:[e.jsx(t,{children:e.jsxs(d,{children:["Position: ",o]})}),e.jsx(m,{children:e.jsxs("p",{className:"text-sm text-muted-foreground",children:["This modal slides in from the ",o.toLowerCase(),"."]})}),e.jsx(n,{children:e.jsx(p,{asChild:!0,children:e.jsx(a,{variant:"outline",children:"Close"})})})]})]},r))})}},v={render:()=>e.jsxs(i,{children:[e.jsx(u,{asChild:!0,children:e.jsx(a,{variant:"outline",children:"Full Screen"})}),e.jsxs(s,{size:"full",children:[e.jsxs(t,{children:[e.jsx(d,{children:"Full-Screen Modal"}),e.jsx(c,{children:"This modal fills almost the entire viewport."})]}),e.jsx(m,{className:"overflow-y-auto",children:e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-sm text-muted-foreground",children:["Use ",e.jsx("code",{children:'size="full"'})," for full-screen overlays like settings panels, search dialogs, or complex forms that need maximum space."]}),Array.from({length:12}).map((l,r)=>e.jsxs("div",{className:"p-4 rounded-lg border bg-muted/30",children:[e.jsxs("h4",{className:"font-medium",children:["Section ",r+1]}),e.jsx("p",{className:"text-sm text-muted-foreground mt-1",children:"Example content to demonstrate scrolling."})]},r))]})}),e.jsx(n,{children:e.jsx(p,{asChild:!0,children:e.jsx(a,{variant:"outline",children:"Close"})})})]})]})},C={render:()=>e.jsxs(i,{children:[e.jsx(u,{asChild:!0,children:e.jsx(a,{variant:"glass",children:"Open Glass Modal"})}),e.jsxs(s,{size:"md",children:[e.jsxs(t,{children:[e.jsx(d,{children:"Glassmorphism Modal"}),e.jsx(c,{children:"The default glass styling with enhanced backdrop blur."})]}),e.jsx(m,{children:e.jsxs("p",{className:"text-sm text-muted-foreground",children:["All modals use glass styling by default with translucent backgrounds, backdrop blur, and subtle borders. Set ",e.jsxs("code",{children:["glass=","{false}"]})," to use the solid theme background instead."]})}),e.jsxs(n,{children:[e.jsx(p,{asChild:!0,children:e.jsx(a,{variant:"outline",children:"Close"})}),e.jsx(a,{variant:"glass-primary",children:"Confirm"})]})]})]}),parameters:{backgrounds:{default:"gradient"}}},b={render:()=>e.jsxs(i,{children:[e.jsx(u,{asChild:!0,children:e.jsx(a,{variant:"outline",children:"Solid Modal"})}),e.jsxs(s,{size:"md",glass:!1,children:[e.jsxs(t,{children:[e.jsx(d,{children:"Standard Modal"}),e.jsx(c,{children:"No glass effect — uses the theme background."})]}),e.jsx(m,{children:e.jsxs("p",{className:"text-sm text-muted-foreground",children:["Set ",e.jsxs("code",{children:["glass=","{false}"]})," to disable glass styling."]})}),e.jsx(n,{children:e.jsx(p,{asChild:!0,children:e.jsx(a,{variant:"outline",children:"Close"})})})]})]})},y={render:()=>e.jsxs(i,{children:[e.jsx(u,{asChild:!0,children:e.jsx(a,{variant:"destructive",children:"Delete Account"})}),e.jsxs(s,{size:"sm",hideClose:!0,children:[e.jsxs(t,{children:[e.jsx(d,{children:"Delete Account?"}),e.jsx(c,{children:"This action cannot be undone. All your data will be permanently removed."})]}),e.jsxs(n,{children:[e.jsx(p,{asChild:!0,children:e.jsx(a,{variant:"outline",children:"Cancel"})}),e.jsx(a,{variant:"destructive",children:"Yes, Delete"})]})]})]})},N={render:()=>e.jsxs(i,{children:[e.jsx(u,{asChild:!0,children:e.jsx(a,{variant:"outline",children:"Open Modal"})}),e.jsxs(s,{size:"md",children:[e.jsxs(t,{children:[e.jsx(d,{children:"Dark Mode Modal"}),e.jsx(c,{children:"Glass styling adapts automatically in dark mode."})]}),e.jsx(m,{children:e.jsxs("div",{className:"space-y-2",children:[e.jsx(k,{htmlFor:"dark-input",children:"Example Field"}),e.jsx(w,{id:"dark-input",placeholder:"Type something..."})]})}),e.jsxs(n,{children:[e.jsx(p,{asChild:!0,children:e.jsx(a,{variant:"outline",children:"Close"})}),e.jsx(a,{children:"Save"})]})]})]}),parameters:{backgrounds:{default:"dark"}}};var z,D,S;g.parameters={...g.parameters,docs:{...(z=g.parameters)==null?void 0:z.docs,source:{originalSource:`{
  render: () => <Modal>\r
      <ModalTrigger asChild>\r
        <Button variant="outline">Open Modal</Button>\r
      </ModalTrigger>\r
      <ModalContent size="md" position="center">\r
        <ModalHeader>\r
          <ModalTitle>Edit Profile</ModalTitle>\r
          <ModalDescription>\r
            Update your account information. Click save when you're done.\r
          </ModalDescription>\r
        </ModalHeader>\r
        <ModalBody>\r
          <div className="grid gap-4">\r
            <div className="space-y-2">\r
              <Label htmlFor="name">Name</Label>\r
              <Input id="name" defaultValue="Jane Doe" />\r
            </div>\r
            <div className="space-y-2">\r
              <Label htmlFor="email">Email</Label>\r
              <Input id="email" type="email" defaultValue="jane@example.com" />\r
            </div>\r
          </div>\r
        </ModalBody>\r
        <ModalFooter>\r
          <ModalClose asChild>\r
            <Button variant="outline">Cancel</Button>\r
          </ModalClose>\r
          <Button>Save Changes</Button>\r
        </ModalFooter>\r
      </ModalContent>\r
    </Modal>
}`,...(S=(D=g.parameters)==null?void 0:D.docs)==null?void 0:S.source}}};var H,_,I;f.parameters={...f.parameters,docs:{...(H=f.parameters)==null?void 0:H.docs,source:{originalSource:`{
  render: () => {
    const sizes = ['sm', 'md', 'lg', 'xl', '2xl'] as const;
    return <div className="flex flex-wrap gap-2">\r
        {sizes.map(size => <Modal key={size}>\r
            <ModalTrigger asChild>\r
              <Button variant="outline">{size}</Button>\r
            </ModalTrigger>\r
            <ModalContent size={size}>\r
              <ModalHeader>\r
                <ModalTitle>Size: {size}</ModalTitle>\r
                <ModalDescription>\r
                  This modal uses the <code className="text-xs bg-muted px-1 rounded">{size}</code> size variant.\r
                </ModalDescription>\r
              </ModalHeader>\r
              <ModalBody>\r
                <p className="text-sm text-muted-foreground">\r
                  Modals can be sized from sm to 4xl, plus a full-screen variant.\r
                </p>\r
              </ModalBody>\r
              <ModalFooter>\r
                <ModalClose asChild>\r
                  <Button variant="outline">Close</Button>\r
                </ModalClose>\r
              </ModalFooter>\r
            </ModalContent>\r
          </Modal>)}\r
      </div>;
  }
}`,...(I=(_=f.parameters)==null?void 0:_.docs)==null?void 0:I.source}}};var O,A,L;j.parameters={...j.parameters,docs:{...(O=j.parameters)==null?void 0:O.docs,source:{originalSource:`{
  render: () => {
    const positions = [{
      value: 'center' as const,
      label: 'Center'
    }, {
      value: 'top' as const,
      label: 'Top'
    }, {
      value: 'bottom' as const,
      label: 'Bottom'
    }, {
      value: 'left' as const,
      label: 'Left'
    }, {
      value: 'right' as const,
      label: 'Right'
    }];
    return <div className="flex flex-wrap gap-2">\r
        {positions.map(({
        value,
        label
      }) => <Modal key={value}>\r
            <ModalTrigger asChild>\r
              <Button variant="outline">{label}</Button>\r
            </ModalTrigger>\r
            <ModalContent size="sm" position={value}>\r
              <ModalHeader>\r
                <ModalTitle>Position: {label}</ModalTitle>\r
              </ModalHeader>\r
              <ModalBody>\r
                <p className="text-sm text-muted-foreground">\r
                  This modal slides in from the {label.toLowerCase()}.\r
                </p>\r
              </ModalBody>\r
              <ModalFooter>\r
                <ModalClose asChild>\r
                  <Button variant="outline">Close</Button>\r
                </ModalClose>\r
              </ModalFooter>\r
            </ModalContent>\r
          </Modal>)}\r
      </div>;
  }
}`,...(L=(A=j.parameters)==null?void 0:A.docs)==null?void 0:L.source}}};var P,V,E;v.parameters={...v.parameters,docs:{...(P=v.parameters)==null?void 0:P.docs,source:{originalSource:`{
  render: () => <Modal>\r
      <ModalTrigger asChild>\r
        <Button variant="outline">Full Screen</Button>\r
      </ModalTrigger>\r
      <ModalContent size="full">\r
        <ModalHeader>\r
          <ModalTitle>Full-Screen Modal</ModalTitle>\r
          <ModalDescription>\r
            This modal fills almost the entire viewport.\r
          </ModalDescription>\r
        </ModalHeader>\r
        <ModalBody className="overflow-y-auto">\r
          <div className="space-y-4">\r
            <p className="text-sm text-muted-foreground">\r
              Use <code>size="full"</code> for full-screen overlays like settings panels,\r
              search dialogs, or complex forms that need maximum space.\r
            </p>\r
            {Array.from({
            length: 12
          }).map((_, i) => <div key={i} className="p-4 rounded-lg border bg-muted/30">\r
                <h4 className="font-medium">Section {i + 1}</h4>\r
                <p className="text-sm text-muted-foreground mt-1">\r
                  Example content to demonstrate scrolling.\r
                </p>\r
              </div>)}\r
          </div>\r
        </ModalBody>\r
        <ModalFooter>\r
          <ModalClose asChild>\r
            <Button variant="outline">Close</Button>\r
          </ModalClose>\r
        </ModalFooter>\r
      </ModalContent>\r
    </Modal>
}`,...(E=(V=v.parameters)==null?void 0:V.docs)==null?void 0:E.source}}};var G,R,U;C.parameters={...C.parameters,docs:{...(G=C.parameters)==null?void 0:G.docs,source:{originalSource:`{
  render: () => <Modal>\r
      <ModalTrigger asChild>\r
        <Button variant="glass">Open Glass Modal</Button>\r
      </ModalTrigger>\r
      <ModalContent size="md">\r
        <ModalHeader>\r
          <ModalTitle>Glassmorphism Modal</ModalTitle>\r
          <ModalDescription>\r
            The default glass styling with enhanced backdrop blur.\r
          </ModalDescription>\r
        </ModalHeader>\r
        <ModalBody>\r
          <p className="text-sm text-muted-foreground">\r
            All modals use glass styling by default with translucent backgrounds,\r
            backdrop blur, and subtle borders. Set <code>glass={"{false}"}</code> to\r
            use the solid theme background instead.\r
          </p>\r
        </ModalBody>\r
        <ModalFooter>\r
          <ModalClose asChild>\r
            <Button variant="outline">Close</Button>\r
          </ModalClose>\r
          <Button variant="glass-primary">Confirm</Button>\r
        </ModalFooter>\r
      </ModalContent>\r
    </Modal>,
  parameters: {
    backgrounds: {
      default: 'gradient'
    }
  }
}`,...(U=(R=C.parameters)==null?void 0:R.docs)==null?void 0:U.source}}};var q,J,Y;b.parameters={...b.parameters,docs:{...(q=b.parameters)==null?void 0:q.docs,source:{originalSource:`{
  render: () => <Modal>\r
      <ModalTrigger asChild>\r
        <Button variant="outline">Solid Modal</Button>\r
      </ModalTrigger>\r
      <ModalContent size="md" glass={false}>\r
        <ModalHeader>\r
          <ModalTitle>Standard Modal</ModalTitle>\r
          <ModalDescription>\r
            No glass effect — uses the theme background.\r
          </ModalDescription>\r
        </ModalHeader>\r
        <ModalBody>\r
          <p className="text-sm text-muted-foreground">\r
            Set <code>glass={"{false}"}</code> to disable glass styling.\r
          </p>\r
        </ModalBody>\r
        <ModalFooter>\r
          <ModalClose asChild>\r
            <Button variant="outline">Close</Button>\r
          </ModalClose>\r
        </ModalFooter>\r
      </ModalContent>\r
    </Modal>
}`,...(Y=(J=b.parameters)==null?void 0:J.docs)==null?void 0:Y.source}}};var X,K,Q;y.parameters={...y.parameters,docs:{...(X=y.parameters)==null?void 0:X.docs,source:{originalSource:`{
  render: () => <Modal>\r
      <ModalTrigger asChild>\r
        <Button variant="destructive">Delete Account</Button>\r
      </ModalTrigger>\r
      <ModalContent size="sm" hideClose>\r
        <ModalHeader>\r
          <ModalTitle>Delete Account?</ModalTitle>\r
          <ModalDescription>\r
            This action cannot be undone. All your data will be permanently removed.\r
          </ModalDescription>\r
        </ModalHeader>\r
        <ModalFooter>\r
          <ModalClose asChild>\r
            <Button variant="outline">Cancel</Button>\r
          </ModalClose>\r
          <Button variant="destructive">Yes, Delete</Button>\r
        </ModalFooter>\r
      </ModalContent>\r
    </Modal>
}`,...(Q=(K=y.parameters)==null?void 0:K.docs)==null?void 0:Q.source}}};var W,Z,$;N.parameters={...N.parameters,docs:{...(W=N.parameters)==null?void 0:W.docs,source:{originalSource:`{
  render: () => <Modal>\r
      <ModalTrigger asChild>\r
        <Button variant="outline">Open Modal</Button>\r
      </ModalTrigger>\r
      <ModalContent size="md">\r
        <ModalHeader>\r
          <ModalTitle>Dark Mode Modal</ModalTitle>\r
          <ModalDescription>\r
            Glass styling adapts automatically in dark mode.\r
          </ModalDescription>\r
        </ModalHeader>\r
        <ModalBody>\r
          <div className="space-y-2">\r
            <Label htmlFor="dark-input">Example Field</Label>\r
            <Input id="dark-input" placeholder="Type something..." />\r
          </div>\r
        </ModalBody>\r
        <ModalFooter>\r
          <ModalClose asChild>\r
            <Button variant="outline">Close</Button>\r
          </ModalClose>\r
          <Button>Save</Button>\r
        </ModalFooter>\r
      </ModalContent>\r
    </Modal>,
  parameters: {
    backgrounds: {
      default: 'dark'
    }
  }
}`,...($=(Z=N.parameters)==null?void 0:Z.docs)==null?void 0:$.source}}};const Ue=["Default","Sizes","Positions","FullScreen","GlassModal","NoGlass","AlertModal","DarkMode"];export{y as AlertModal,N as DarkMode,g as Default,v as FullScreen,C as GlassModal,b as NoGlass,j as Positions,f as Sizes,Ue as __namedExportsOrder,Re as default};
