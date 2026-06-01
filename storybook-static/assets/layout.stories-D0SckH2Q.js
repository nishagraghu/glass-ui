import{P as h,F as e}from"./iframe-BDz24H4m.js";import{a as i}from"./utils-DclmTqRz.js";import{C as F}from"./chevron-right-DXqM3Gk9.js";import{c as J}from"./createLucideIcon-C_Ro6Ey0.js";import{M as W}from"./menu-FEMHxwGB.js";import{X}from"./x-CllBBB4U.js";import{B as k}from"./button-BRCsnH5s.js";import"./preload-helper-C1FmrZbK.js";import"./index-BBBE57uZ.js";import"./index-cB7CKKJ6.js";import"./index-DQHfBcw3.js";import"./motion-DWBjWrEX.js";/**
 * @license lucide-react v1.17.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],Q=J("chevron-left",K),Y=h.createContext({collapsed:!1,toggleCollapsed:()=>{}});function a({glass:s=!1,sidebar:f,sidebarWidth:v="16rem",sidebarCollapsible:E=!1,sidebarDefaultCollapsed:_=!1,onSidebarCollapseChange:n,header:r,headerHeight:l="3.5rem",footer:N,children:P,className:V,...z}){const[t,I]=h.useState(_),b=h.useCallback(()=>{I(B=>{const j=!B;return n==null||n(j),j})},[n]),o=!!f,y="3.5rem";return e.jsx(Y.Provider,{value:{collapsed:t,toggleCollapsed:b},children:e.jsxs("div",{className:i("flex h-screen overflow-hidden",s&&"glass-panel",V),...z,children:[r&&e.jsxs("div",{className:i("fixed top-0 left-0 right-0 z-30 flex items-center gap-3 border-b px-4",s&&"bg-white/10 dark:bg-black/20 backdrop-blur-md border-white/10 dark:border-white/5"),style:{height:l},children:[o&&E&&e.jsx("button",{type:"button",onClick:b,className:"rounded-md p-1.5 hover:bg-white/10 transition-colors","aria-label":t?"Expand sidebar":"Collapse sidebar",children:t?e.jsx(F,{className:"h-4 w-4"}):e.jsx(Q,{className:"h-4 w-4"})}),e.jsx("div",{className:"flex-1 flex items-center gap-3 overflow-hidden",children:r}),o&&e.jsx("button",{type:"button",onClick:b,className:"lg:hidden rounded-md p-1.5 hover:bg-white/10 transition-colors","aria-label":"Toggle menu",children:t?e.jsx(W,{className:"h-4 w-4"}):e.jsx(X,{className:"h-4 w-4"})})]}),o&&e.jsx("aside",{className:i("fixed left-0 z-20 flex flex-col overflow-y-auto transition-all duration-300 ease-in-out",s&&"bg-white/20 dark:bg-black/30 backdrop-blur-xl border-r border-white/10 dark:border-white/5",!r&&"top-0",r&&"top-[var(--layout-header-height)]"),style:{width:t?y:v,height:r?`calc(100vh - ${l})`:"100vh","--layout-header-height":l,top:r?l:0},children:e.jsx("div",{className:"flex flex-col h-full p-2",children:f})}),e.jsxs("div",{className:"flex flex-col flex-1 min-w-0 transition-all duration-300 ease-in-out",style:{marginLeft:o?t?y:v:0,marginTop:r?l:0},children:[e.jsx("main",{className:"flex-1 overflow-auto p-6",children:P}),N&&e.jsx("footer",{className:i("border-t px-6 py-3 text-sm text-muted-foreground",s&&"border-white/10 dark:border-white/5 bg-white/5 dark:bg-black/10"),children:N})]})]})})}a.displayName="Layout";a.__docgenInfo={description:"",methods:[],displayName:"Layout",props:{glass:{required:!1,tsType:{name:"boolean"},description:"Apply glassmorphism styling",defaultValue:{value:"false",computed:!1}},sidebar:{required:!1,tsType:{name:"ReactNode"},description:"Sidebar content"},sidebarWidth:{required:!1,tsType:{name:"string"},description:'Sidebar width (CSS value). Defaults to "16rem"',defaultValue:{value:'"16rem"',computed:!1}},sidebarCollapsible:{required:!1,tsType:{name:"boolean"},description:"Enable collapsible sidebar",defaultValue:{value:"false",computed:!1}},sidebarDefaultCollapsed:{required:!1,tsType:{name:"boolean"},description:"Sidebar starts collapsed",defaultValue:{value:"false",computed:!1}},onSidebarCollapseChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(collapsed: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"collapsed"}],return:{name:"void"}}},description:"Callback when sidebar collapse state changes"},header:{required:!1,tsType:{name:"ReactNode"},description:"Header content (top bar)"},headerHeight:{required:!1,tsType:{name:"string"},description:'Header height. Defaults to "3.5rem"',defaultValue:{value:'"3.5rem"',computed:!1}},footer:{required:!1,tsType:{name:"ReactNode"},description:"Footer content"},children:{required:!0,tsType:{name:"ReactNode"},description:"Main content"}},composes:["HTMLAttributes"]};const me={title:"UI/Layout",component:a,parameters:{layout:"fullscreen"},tags:["autodocs"]},g=()=>e.jsxs("nav",{className:"flex flex-col gap-1",children:[e.jsx("div",{className:"px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider",children:"Main"}),["Dashboard","Analytics","Reports"].map(s=>e.jsx("a",{href:"#",className:"flex items-center gap-2 px-3 py-2 text-sm rounded-md hover:bg-white/10 transition-colors",children:s},s)),e.jsx("div",{className:"px-3 py-2 mt-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider",children:"Management"}),["Employees","Departments","Settings"].map(s=>e.jsx("a",{href:"#",className:"flex items-center gap-2 px-3 py-2 text-sm rounded-md hover:bg-white/10 transition-colors",children:s},s))]}),d=()=>e.jsxs(h.Fragment,{children:[e.jsx("h1",{className:"text-sm font-semibold truncate",children:"Glass UI Dashboard"}),e.jsxs("div",{className:"ml-auto flex items-center gap-2",children:[e.jsx(k,{size:"sm",variant:"ghost",children:"Help"}),e.jsx(k,{size:"sm",children:"Profile"})]})]}),c={args:{children:null},render:()=>e.jsx(a,{header:e.jsx(d,{}),sidebar:e.jsx(g,{}),children:e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold",children:"Dashboard"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:["Revenue","Users","Orders"].map(s=>e.jsxs("div",{className:"rounded-lg border bg-card p-4",children:[e.jsx("p",{className:"text-sm text-muted-foreground",children:s}),e.jsx("p",{className:"text-2xl font-bold mt-1",children:"$12,345"})]},s))})]})})},m={args:{children:null},parameters:{backgrounds:{default:"gradient"}},render:()=>e.jsx(a,{glass:!0,header:e.jsx(d,{}),sidebar:e.jsx(g,{}),children:e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold",children:"Glass Dashboard"}),e.jsx("p",{className:"text-muted-foreground",children:"All panels use glassmorphism styling with backdrop blur."}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:["Revenue","Users","Orders"].map(s=>e.jsxs("div",{className:"glass-panel p-4",children:[e.jsx("p",{className:"text-sm opacity-70",children:s}),e.jsx("p",{className:"text-2xl font-bold mt-1",children:"$12,345"})]},s))})]})})},p={args:{children:null},render:()=>e.jsx(a,{header:e.jsx(d,{}),sidebar:e.jsx(g,{}),sidebarCollapsible:!0,children:e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold",children:"Collapsible Sidebar"}),e.jsx("p",{className:"text-muted-foreground",children:"Click the chevron in the header to toggle the sidebar."}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:["Analytics","Performance"].map(s=>e.jsx("div",{className:"rounded-lg border bg-card p-4 h-32",children:e.jsx("p",{className:"text-sm text-muted-foreground",children:s})},s))})]})})},u={args:{children:null},render:()=>e.jsx(a,{header:e.jsx(d,{}),children:e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold",children:"Minimal Layout"}),e.jsx("p",{className:"text-muted-foreground",children:"Just a header and content — no sidebar, no footer."})]})})},x={args:{children:null},parameters:{backgrounds:{default:"dark"}},render:()=>e.jsx(a,{glass:!0,header:e.jsx(d,{}),sidebar:e.jsx(g,{}),children:e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold",children:"Dark Mode Layout"}),e.jsx("p",{className:"text-muted-foreground",children:"Glass layout in dark mode with glassmorphism styling."}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:["Revenue","Users","Orders"].map(s=>e.jsxs("div",{className:"glass-panel p-4",children:[e.jsx("p",{className:"text-sm opacity-70",children:s}),e.jsx("p",{className:"text-2xl font-bold mt-1",children:"$12,345"})]},s))})]})})};var w,C,L;c.parameters={...c.parameters,docs:{...(w=c.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    children: null
  } as never,
  render: () => <Layout header={<HeaderContent />} sidebar={<SidebarContent />}>\r
      <div className="space-y-4">\r
        <h2 className="text-2xl font-bold">Dashboard</h2>\r
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">\r
          {["Revenue", "Users", "Orders"].map(card => <div key={card} className="rounded-lg border bg-card p-4">\r
              <p className="text-sm text-muted-foreground">{card}</p>\r
              <p className="text-2xl font-bold mt-1">$12,345</p>\r
            </div>)}\r
        </div>\r
      </div>\r
    </Layout>
}`,...(L=(C=c.parameters)==null?void 0:C.docs)==null?void 0:L.source}}};var S,D,M;m.parameters={...m.parameters,docs:{...(S=m.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    children: null
  } as never,
  parameters: {
    backgrounds: {
      default: "gradient"
    }
  },
  render: () => <Layout glass header={<HeaderContent />} sidebar={<SidebarContent />}>\r
      <div className="space-y-4">\r
        <h2 className="text-2xl font-bold">Glass Dashboard</h2>\r
        <p className="text-muted-foreground">\r
          All panels use glassmorphism styling with backdrop blur.\r
        </p>\r
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">\r
          {["Revenue", "Users", "Orders"].map(card => <div key={card} className="glass-panel p-4">\r
              <p className="text-sm opacity-70">{card}</p>\r
              <p className="text-2xl font-bold mt-1">$12,345</p>\r
            </div>)}\r
        </div>\r
      </div>\r
    </Layout>
}`,...(M=(D=m.parameters)==null?void 0:D.docs)==null?void 0:M.source}}};var R,T,q;p.parameters={...p.parameters,docs:{...(R=p.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    children: null
  } as never,
  render: () => <Layout header={<HeaderContent />} sidebar={<SidebarContent />} sidebarCollapsible>\r
      <div className="space-y-4">\r
        <h2 className="text-2xl font-bold">Collapsible Sidebar</h2>\r
        <p className="text-muted-foreground">\r
          Click the chevron in the header to toggle the sidebar.\r
        </p>\r
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">\r
          {["Analytics", "Performance"].map(card => <div key={card} className="rounded-lg border bg-card p-4 h-32">\r
              <p className="text-sm text-muted-foreground">{card}</p>\r
            </div>)}\r
        </div>\r
      </div>\r
    </Layout>
}`,...(q=(T=p.parameters)==null?void 0:T.docs)==null?void 0:q.source}}};var U,A,G;u.parameters={...u.parameters,docs:{...(U=u.parameters)==null?void 0:U.docs,source:{originalSource:`{
  args: {
    children: null
  } as never,
  render: () => <Layout header={<HeaderContent />}>\r
      <div className="space-y-4">\r
        <h2 className="text-2xl font-bold">Minimal Layout</h2>\r
        <p className="text-muted-foreground">\r
          Just a header and content — no sidebar, no footer.\r
        </p>\r
      </div>\r
    </Layout>
}`,...(G=(A=u.parameters)==null?void 0:A.docs)==null?void 0:G.source}}};var H,O,$;x.parameters={...x.parameters,docs:{...(H=x.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    children: null
  } as never,
  parameters: {
    backgrounds: {
      default: "dark"
    }
  },
  render: () => <Layout glass header={<HeaderContent />} sidebar={<SidebarContent />}>\r
      <div className="space-y-4">\r
        <h2 className="text-2xl font-bold">Dark Mode Layout</h2>\r
        <p className="text-muted-foreground">\r
          Glass layout in dark mode with glassmorphism styling.\r
        </p>\r
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">\r
          {["Revenue", "Users", "Orders"].map(card => <div key={card} className="glass-panel p-4">\r
              <p className="text-sm opacity-70">{card}</p>\r
              <p className="text-2xl font-bold mt-1">$12,345</p>\r
            </div>)}\r
        </div>\r
      </div>\r
    </Layout>
}`,...($=(O=x.parameters)==null?void 0:O.docs)==null?void 0:$.source}}};const pe=["Default","Glass","CollapsibleSidebar","Minimal","DarkMode"];export{p as CollapsibleSidebar,x as DarkMode,c as Default,m as Glass,u as Minimal,pe as __namedExportsOrder,me as default};
