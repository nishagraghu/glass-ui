import{P as t,F as e}from"./iframe-BDz24H4m.js";import{a as h}from"./utils-DclmTqRz.js";import{B as _}from"./button-BRCsnH5s.js";import{P as U,i as F,C as G,h as K,a as H,d as J,f as Q,b as X,c as Y,e as Z}from"./popover-_ya4b09x.js";import{C as $}from"./check-RaRK1Hj9.js";import"./preload-helper-C1FmrZbK.js";import"./index-BBBE57uZ.js";import"./index-cB7CKKJ6.js";import"./index-DQHfBcw3.js";import"./motion-DWBjWrEX.js";import"./createLucideIcon-C_Ro6Ey0.js";import"./index-CgZ3Q6LK.js";import"./index-B2vjtv8R.js";import"./index-BCiTUjQu.js";import"./index-BaxtJhVv.js";import"./index-DwRPqxNB.js";import"./index-aFKaVgUN.js";import"./index-BtZ9HLFn.js";import"./index-mSzgyFlX.js";import"./index-0NPBc0yh.js";import"./index-BvGHiryW.js";import"./index-cC32bGNE.js";import"./dialog-DbiSDh3a.js";import"./x-CllBBB4U.js";import"./search-BIyKnvxz.js";import"./index-DjRN8y6h.js";import"./floating-ui.dom-Cc2GnI-s.js";import"./index-Cjm2wJKe.js";function s({options:l,value:a,onChange:r,placeholder:O="Select an option...",searchPlaceholder:L="Search...",emptyMessage:R="No results found.",disabled:E=!1,className:I,align:W="start"}){const[v,g]=t.useState(!1),b=l.find(n=>n.value===a);return e.jsxs(U,{open:v,onOpenChange:g,children:[e.jsx(F,{asChild:!0,children:e.jsxs(_,{variant:"outline",role:"combobox","aria-expanded":v,className:h("w-[300px] justify-between",!a&&"text-muted-foreground",I),disabled:E,children:[(b==null?void 0:b.label)??O,e.jsx(G,{className:"ml-2 h-4 w-4 shrink-0 opacity-50"})]})}),e.jsx(K,{className:"w-[300px] p-0 glass-panel",align:W,children:e.jsxs(H,{children:[e.jsx(J,{placeholder:L}),e.jsxs(Q,{children:[e.jsx(X,{children:R}),e.jsx(Y,{children:l.map(n=>e.jsxs(Z,{value:n.value,onSelect:()=>{r==null||r(n.value===a?"":n.value),g(!1)},disabled:n.disabled,children:[e.jsx($,{className:h("mr-2 h-4 w-4",a===n.value?"opacity-100":"opacity-0")}),n.label]},n.value))})]})]})})]})}s.__docgenInfo={description:"",methods:[],displayName:"Combobox",props:{options:{required:!0,tsType:{name:"Array",elements:[{name:"ComboboxOption"}],raw:"ComboboxOption[]"},description:""},value:{required:!1,tsType:{name:"string"},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:""},placeholder:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'"Select an option..."',computed:!1}},searchPlaceholder:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'"Search..."',computed:!1}},emptyMessage:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'"No results found."',computed:!1}},disabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},className:{required:!1,tsType:{name:"string"},description:""},align:{required:!1,tsType:{name:"union",raw:'"start" | "center" | "end"',elements:[{name:"literal",value:'"start"'},{name:"literal",value:'"center"'},{name:"literal",value:'"end"'}]},description:"",defaultValue:{value:'"start"',computed:!1}}}};const Be={title:"UI/Combobox",component:s,parameters:{layout:"centered"},tags:["autodocs"]},p=[{value:"next.js",label:"Next.js"},{value:"sveltekit",label:"SvelteKit"},{value:"nuxt.js",label:"Nuxt.js"},{value:"remix",label:"Remix"},{value:"astro",label:"Astro"},{value:"angular",label:"Angular"},{value:"vue",label:"Vue.js"},{value:"react",label:"React"}],o={args:{options:p,placeholder:"Select framework...",searchPlaceholder:"Search frameworks...",emptyMessage:"No framework found."},render:l=>{const[a,r]=t.useState("");return e.jsx(s,{...l,value:a,onChange:r})}},u={args:{options:p,placeholder:"Select framework...",searchPlaceholder:"Search frameworks..."},render:l=>{const[a,r]=t.useState("next.js");return e.jsx(s,{...l,value:a,onChange:r})}},i={args:{options:p,placeholder:"Select framework...",disabled:!0},render:l=>{const[a,r]=t.useState("");return e.jsx(s,{...l,value:a,onChange:r})}},c={args:{options:[{value:"react",label:"React"},{value:"vue",label:"Vue.js"},{value:"angular",label:"Angular",disabled:!0},{value:"svelte",label:"Svelte"}],placeholder:"Select framework..."},render:l=>{const[a,r]=t.useState("");return e.jsx(s,{...l,value:a,onChange:r})}},m={args:{options:[{value:"afghanistan",label:"Afghanistan"},{value:"albania",label:"Albania"},{value:"algeria",label:"Algeria"},{value:"andorra",label:"Andorra"},{value:"angola",label:"Angola"},{value:"argentina",label:"Argentina"},{value:"armenia",label:"Armenia"},{value:"australia",label:"Australia"},{value:"austria",label:"Austria"},{value:"azerbaijan",label:"Azerbaijan"},{value:"bahamas",label:"Bahamas"},{value:"bahrain",label:"Bahrain"},{value:"bangladesh",label:"Bangladesh"},{value:"barbados",label:"Barbados"},{value:"belarus",label:"Belarus"},{value:"belgium",label:"Belgium"},{value:"belize",label:"Belize"},{value:"benin",label:"Benin"},{value:"bhutan",label:"Bhutan"},{value:"bolivia",label:"Bolivia"}],placeholder:"Select country...",searchPlaceholder:"Search countries...",emptyMessage:"No country found."},render:l=>{const[a,r]=t.useState("");return e.jsx(s,{...l,value:a,onChange:r})}},d={args:{options:p,placeholder:"Select framework...",searchPlaceholder:"Search frameworks..."},render:l=>{const[a,r]=t.useState("next.js");return e.jsx(s,{...l,value:a,onChange:r})},parameters:{backgrounds:{default:"dark"}}};var f,x,S;o.parameters={...o.parameters,docs:{...(f=o.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    options: frameworks,
    placeholder: "Select framework...",
    searchPlaceholder: "Search frameworks...",
    emptyMessage: "No framework found."
  },
  render: args => {
    const [value, setValue] = useState("");
    return <Combobox {...args} value={value} onChange={setValue} />;
  }
}`,...(S=(x=o.parameters)==null?void 0:x.docs)==null?void 0:S.source}}};var j,C,k;u.parameters={...u.parameters,docs:{...(j=u.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    options: frameworks,
    placeholder: "Select framework...",
    searchPlaceholder: "Search frameworks..."
  },
  render: args => {
    const [value, setValue] = useState("next.js");
    return <Combobox {...args} value={value} onChange={setValue} />;
  }
}`,...(k=(C=u.parameters)==null?void 0:C.docs)==null?void 0:k.source}}};var w,y,V;i.parameters={...i.parameters,docs:{...(w=i.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    options: frameworks,
    placeholder: "Select framework...",
    disabled: true
  },
  render: args => {
    const [value, setValue] = useState("");
    return <Combobox {...args} value={value} onChange={setValue} />;
  }
}`,...(V=(y=i.parameters)==null?void 0:y.docs)==null?void 0:V.source}}};var A,B,N;c.parameters={...c.parameters,docs:{...(A=c.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    options: [{
      value: "react",
      label: "React"
    }, {
      value: "vue",
      label: "Vue.js"
    }, {
      value: "angular",
      label: "Angular",
      disabled: true
    }, {
      value: "svelte",
      label: "Svelte"
    }],
    placeholder: "Select framework..."
  },
  render: args => {
    const [value, setValue] = useState("");
    return <Combobox {...args} value={value} onChange={setValue} />;
  }
}`,...(N=(B=c.parameters)==null?void 0:B.docs)==null?void 0:N.source}}};var P,T,q;m.parameters={...m.parameters,docs:{...(P=m.parameters)==null?void 0:P.docs,source:{originalSource:`{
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
    placeholder: "Select country...",
    searchPlaceholder: "Search countries...",
    emptyMessage: "No country found."
  },
  render: args => {
    const [value, setValue] = useState("");
    return <Combobox {...args} value={value} onChange={setValue} />;
  }
}`,...(q=(T=m.parameters)==null?void 0:T.docs)==null?void 0:q.source}}};var D,z,M;d.parameters={...d.parameters,docs:{...(D=d.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    options: frameworks,
    placeholder: "Select framework...",
    searchPlaceholder: "Search frameworks..."
  },
  render: args => {
    const [value, setValue] = useState("next.js");
    return <Combobox {...args} value={value} onChange={setValue} />;
  },
  parameters: {
    backgrounds: {
      default: 'dark'
    }
  }
}`,...(M=(z=d.parameters)==null?void 0:z.docs)==null?void 0:M.source}}};const Ne=["Default","WithValue","Disabled","WithDisabledOptions","LargeList","DarkMode"];export{d as DarkMode,o as Default,i as Disabled,m as LargeList,c as WithDisabledOptions,u as WithValue,Ne as __namedExportsOrder,Be as default};
