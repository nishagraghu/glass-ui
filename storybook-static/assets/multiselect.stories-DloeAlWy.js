import{P as t,F as e}from"./iframe-BDz24H4m.js";import{a as x}from"./utils-DclmTqRz.js";import{B as oe}from"./button-BRCsnH5s.js";import{B as j}from"./badge-DmBMG_EK.js";import{P as ue,i as ie,C as ce,h as de,a as me,d as pe,f as ve,b as be,c as w,e as y,g as ge}from"./popover-_ya4b09x.js";import{X as k}from"./x-CllBBB4U.js";import{C as fe}from"./check-RaRK1Hj9.js";import"./preload-helper-C1FmrZbK.js";import"./index-BBBE57uZ.js";import"./index-cB7CKKJ6.js";import"./index-DQHfBcw3.js";import"./motion-DWBjWrEX.js";import"./createLucideIcon-C_Ro6Ey0.js";import"./index-CgZ3Q6LK.js";import"./index-B2vjtv8R.js";import"./index-BCiTUjQu.js";import"./index-BaxtJhVv.js";import"./index-DwRPqxNB.js";import"./index-aFKaVgUN.js";import"./index-BtZ9HLFn.js";import"./index-mSzgyFlX.js";import"./index-0NPBc0yh.js";import"./index-BvGHiryW.js";import"./index-cC32bGNE.js";import"./dialog-DbiSDh3a.js";import"./search-BIyKnvxz.js";import"./index-DjRN8y6h.js";import"./floating-ui.dom-Cc2GnI-s.js";import"./index-Cjm2wJKe.js";function n({options:s,value:r=[],onChange:a,placeholder:Q="Select options...",searchPlaceholder:U="Search...",emptyMessage:H="No results found.",disabled:X=!1,className:Y,align:Z="start",maxCount:h=3,maxHeight:$=300}){const[S,ee]=t.useState(!1),[ae,re]=t.useState(""),u=s.filter(l=>r.includes(l.value)),i=u.length>0,le=l=>{r.includes(l)?a==null||a(r.filter(o=>o!==l)):a==null||a([...r,l])},se=l=>{l.stopPropagation(),a==null||a([])},te=(l,o)=>{l.stopPropagation(),a==null||a(r.filter(ne=>ne!==o))};return e.jsxs(ue,{open:S,onOpenChange:ee,children:[e.jsx(ie,{asChild:!0,children:e.jsxs(oe,{variant:"outline",role:"combobox","aria-expanded":S,className:x("w-full min-h-[40px] h-auto justify-between",!i&&"text-muted-foreground",Y),disabled:X,children:[e.jsx("div",{className:"flex flex-wrap items-center gap-1 overflow-hidden",children:i?e.jsxs(e.Fragment,{children:[u.slice(0,h).map(l=>e.jsxs(j,{variant:"secondary",className:"mr-1 mb-0.5",children:[l.label,e.jsx("button",{className:"ml-1 rounded-full outline-none ring-offset-background focus:ring-2 focus:ring-ring focus:ring-offset-2",onClick:o=>te(o,l.value),children:e.jsx(k,{className:"h-3 w-3 text-muted-foreground hover:text-foreground"})})]},l.value)),u.length>h&&e.jsxs(j,{variant:"secondary",className:"mr-1 mb-0.5",children:["+",u.length-h," more"]})]}):e.jsx("span",{children:Q})}),e.jsxs("div",{className:"flex items-center gap-1 ml-2",children:[i&&e.jsx("button",{onClick:se,className:"rounded-full outline-none ring-offset-background focus:ring-2 focus:ring-ring focus:ring-offset-2",children:e.jsx(k,{className:"h-4 w-4 text-muted-foreground hover:text-foreground"})}),e.jsx(ce,{className:"h-4 w-4 shrink-0 opacity-50"})]})]})}),e.jsx(de,{className:"w-full p-0 glass-panel",align:Z,children:e.jsxs(me,{children:[e.jsx(pe,{placeholder:U,value:ae,onValueChange:re}),e.jsxs(ve,{style:{maxHeight:$},children:[e.jsx(be,{children:H}),e.jsx(w,{children:s.map(l=>{const o=r.includes(l.value);return e.jsxs(y,{value:l.value,onSelect:()=>le(l.value),disabled:l.disabled,className:"cursor-pointer",children:[e.jsx("div",{className:x("mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-primary",o?"bg-primary text-primary-foreground":"opacity-50 [&_svg]:invisible"),children:e.jsx(fe,{className:x("h-4 w-4")})}),e.jsx("span",{children:l.label})]},l.value)})}),i&&e.jsxs(e.Fragment,{children:[e.jsx(ge,{}),e.jsx(w,{children:e.jsx(y,{onSelect:()=>a==null?void 0:a([]),className:"justify-center text-center cursor-pointer",children:"Clear all selections"})})]})]})]})})]})}n.__docgenInfo={description:"",methods:[],displayName:"MultiSelect",props:{options:{required:!0,tsType:{name:"Array",elements:[{name:"MultiSelectOption"}],raw:"MultiSelectOption[]"},description:""},value:{required:!1,tsType:{name:"Array",elements:[{name:"string"}],raw:"string[]"},description:"",defaultValue:{value:"[]",computed:!1}},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: string[]) => void",signature:{arguments:[{type:{name:"Array",elements:[{name:"string"}],raw:"string[]"},name:"value"}],return:{name:"void"}}},description:""},placeholder:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'"Select options..."',computed:!1}},searchPlaceholder:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'"Search..."',computed:!1}},emptyMessage:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'"No results found."',computed:!1}},disabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},className:{required:!1,tsType:{name:"string"},description:""},align:{required:!1,tsType:{name:"union",raw:'"start" | "center" | "end"',elements:[{name:"literal",value:'"start"'},{name:"literal",value:'"center"'},{name:"literal",value:'"end"'}]},description:"",defaultValue:{value:'"start"',computed:!1}},maxCount:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"3",computed:!1}},maxHeight:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"300",computed:!1}}}};const Qe={title:"UI/MultiSelect",component:n,parameters:{layout:"centered"},tags:["autodocs"]},f=[{value:"next.js",label:"Next.js"},{value:"sveltekit",label:"SvelteKit"},{value:"nuxt.js",label:"Nuxt.js"},{value:"remix",label:"Remix"},{value:"astro",label:"Astro"},{value:"angular",label:"Angular"},{value:"vue",label:"Vue.js"},{value:"react",label:"React"}],K=[{value:"react",label:"React"},{value:"typescript",label:"TypeScript"},{value:"javascript",label:"JavaScript"},{value:"node",label:"Node.js"},{value:"python",label:"Python"},{value:"java",label:"Java"},{value:"go",label:"Go"},{value:"rust",label:"Rust"},{value:"docker",label:"Docker"},{value:"kubernetes",label:"Kubernetes"},{value:"aws",label:"AWS"},{value:"gcp",label:"Google Cloud"}],c={args:{options:f,placeholder:"Select frameworks...",searchPlaceholder:"Search frameworks...",emptyMessage:"No framework found.",className:"w-[300px]"},render:s=>{const[r,a]=t.useState([]);return e.jsx(n,{...s,value:r,onChange:a})}},d={args:{options:f,placeholder:"Select frameworks...",className:"w-[300px]"},render:s=>{const[r,a]=t.useState(["next.js","react"]);return e.jsx(n,{...s,value:r,onChange:a})}},m={args:{options:K,placeholder:"Select skills...",searchPlaceholder:"Search skills...",className:"w-[350px]"},render:s=>{const[r,a]=t.useState(["react","typescript","node","docker","aws"]);return e.jsx(n,{...s,value:r,onChange:a})}},p={args:{options:K,placeholder:"Select skills...",className:"w-[350px]",maxCount:2},render:s=>{const[r,a]=t.useState(["react","typescript","node","docker"]);return e.jsx(n,{...s,value:r,onChange:a})}},v={args:{options:f,placeholder:"Select frameworks...",disabled:!0,className:"w-[300px]"},render:s=>{const[r,a]=t.useState(["next.js"]);return e.jsx(n,{...s,value:r,onChange:a})}},b={args:{options:[{value:"afghanistan",label:"Afghanistan"},{value:"albania",label:"Albania"},{value:"algeria",label:"Algeria"},{value:"andorra",label:"Andorra"},{value:"angola",label:"Angola"},{value:"argentina",label:"Argentina"},{value:"armenia",label:"Armenia"},{value:"australia",label:"Australia"},{value:"austria",label:"Austria"},{value:"azerbaijan",label:"Azerbaijan"},{value:"bahamas",label:"Bahamas"},{value:"bahrain",label:"Bahrain"},{value:"bangladesh",label:"Bangladesh"},{value:"barbados",label:"Barbados"},{value:"belarus",label:"Belarus"},{value:"belgium",label:"Belgium"},{value:"belize",label:"Belize"},{value:"benin",label:"Benin"},{value:"bhutan",label:"Bhutan"},{value:"bolivia",label:"Bolivia"}],placeholder:"Select countries...",searchPlaceholder:"Search countries...",className:"w-[350px]"},render:s=>{const[r,a]=t.useState(["australia","austria"]);return e.jsx(n,{...s,value:r,onChange:a})}},g={args:{options:f,placeholder:"Select frameworks...",className:"w-[300px]"},render:s=>{const[r,a]=t.useState(["next.js","react","astro"]);return e.jsx(n,{...s,value:r,onChange:a})},parameters:{backgrounds:{default:"dark"}}};var N,V,A;c.parameters={...c.parameters,docs:{...(N=c.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    options: frameworks,
    placeholder: "Select frameworks...",
    searchPlaceholder: "Search frameworks...",
    emptyMessage: "No framework found.",
    className: "w-[300px]"
  },
  render: args => {
    const [value, setValue] = useState<string[]>([]);
    return <MultiSelect {...args} value={value} onChange={setValue} />;
  }
}`,...(A=(V=c.parameters)==null?void 0:V.docs)==null?void 0:A.source}}};var B,M,P;d.parameters={...d.parameters,docs:{...(B=d.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    options: frameworks,
    placeholder: "Select frameworks...",
    className: "w-[300px]"
  },
  render: args => {
    const [value, setValue] = useState<string[]>(["next.js", "react"]);
    return <MultiSelect {...args} value={value} onChange={setValue} />;
  }
}`,...(P=(M=d.parameters)==null?void 0:M.docs)==null?void 0:P.source}}};var T,C,q;m.parameters={...m.parameters,docs:{...(T=m.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    options: skills,
    placeholder: "Select skills...",
    searchPlaceholder: "Search skills...",
    className: "w-[350px]"
  },
  render: args => {
    const [value, setValue] = useState<string[]>(["react", "typescript", "node", "docker", "aws"]);
    return <MultiSelect {...args} value={value} onChange={setValue} />;
  }
}`,...(q=(C=m.parameters)==null?void 0:C.docs)==null?void 0:q.source}}};var D,z,L;p.parameters={...p.parameters,docs:{...(D=p.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    options: skills,
    placeholder: "Select skills...",
    className: "w-[350px]",
    maxCount: 2
  },
  render: args => {
    const [value, setValue] = useState<string[]>(["react", "typescript", "node", "docker"]);
    return <MultiSelect {...args} value={value} onChange={setValue} />;
  }
}`,...(L=(z=p.parameters)==null?void 0:z.docs)==null?void 0:L.source}}};var O,R,_;v.parameters={...v.parameters,docs:{...(O=v.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    options: frameworks,
    placeholder: "Select frameworks...",
    disabled: true,
    className: "w-[300px]"
  },
  render: args => {
    const [value, setValue] = useState<string[]>(["next.js"]);
    return <MultiSelect {...args} value={value} onChange={setValue} />;
  }
}`,...(_=(R=v.parameters)==null?void 0:R.docs)==null?void 0:_.source}}};var E,I,F;b.parameters={...b.parameters,docs:{...(E=b.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    options: [{
      value: "afghanistan",
      label: "Afghanistan"
    }, {
      value: "albania",
      label: "Albania"
    }, {
      value: "algeria",
      label: "Algeria"
    }, {
      value: "andorra",
      label: "Andorra"
    }, {
      value: "angola",
      label: "Angola"
    }, {
      value: "argentina",
      label: "Argentina"
    }, {
      value: "armenia",
      label: "Armenia"
    }, {
      value: "australia",
      label: "Australia"
    }, {
      value: "austria",
      label: "Austria"
    }, {
      value: "azerbaijan",
      label: "Azerbaijan"
    }, {
      value: "bahamas",
      label: "Bahamas"
    }, {
      value: "bahrain",
      label: "Bahrain"
    }, {
      value: "bangladesh",
      label: "Bangladesh"
    }, {
      value: "barbados",
      label: "Barbados"
    }, {
      value: "belarus",
      label: "Belarus"
    }, {
      value: "belgium",
      label: "Belgium"
    }, {
      value: "belize",
      label: "Belize"
    }, {
      value: "benin",
      label: "Benin"
    }, {
      value: "bhutan",
      label: "Bhutan"
    }, {
      value: "bolivia",
      label: "Bolivia"
    }],
    placeholder: "Select countries...",
    searchPlaceholder: "Search countries...",
    className: "w-[350px]"
  },
  render: args => {
    const [value, setValue] = useState<string[]>(["australia", "austria"]);
    return <MultiSelect {...args} value={value} onChange={setValue} />;
  }
}`,...(F=(I=b.parameters)==null?void 0:I.docs)==null?void 0:F.source}}};var G,W,J;g.parameters={...g.parameters,docs:{...(G=g.parameters)==null?void 0:G.docs,source:{originalSource:`{
  args: {
    options: frameworks,
    placeholder: "Select frameworks...",
    className: "w-[300px]"
  },
  render: args => {
    const [value, setValue] = useState<string[]>(["next.js", "react", "astro"]);
    return <MultiSelect {...args} value={value} onChange={setValue} />;
  },
  parameters: {
    backgrounds: {
      default: 'dark'
    }
  }
}`,...(J=(W=g.parameters)==null?void 0:W.docs)==null?void 0:J.source}}};const Ue=["Default","WithValues","ManySelections","LimitedDisplay","Disabled","LargeList","DarkMode"];export{g as DarkMode,c as Default,v as Disabled,b as LargeList,p as LimitedDisplay,m as ManySelections,d as WithValues,Ue as __namedExportsOrder,Qe as default};
