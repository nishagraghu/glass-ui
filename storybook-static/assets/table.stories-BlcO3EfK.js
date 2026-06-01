import{P as n,F as e}from"./iframe-BDz24H4m.js";import{c as $}from"./index-DQHfBcw3.js";import{a as d}from"./utils-DclmTqRz.js";import{m as F,b as E}from"./motion-DWBjWrEX.js";import"./preload-helper-C1FmrZbK.js";const U=$("w-full caption-bottom text-sm",{variants:{variant:{default:"",glass:"backdrop-blur-md bg-white/10 dark:bg-black/20 border border-white/20 dark:border-white/10 rounded-xl overflow-hidden"},size:{default:"",sm:"[&_th]:h-8 [&_th]:px-3 [&_td]:p-2",lg:"[&_th]:h-14 [&_th]:px-6 [&_td]:p-5"}},defaultVariants:{variant:"default",size:"default"}}),i=n.forwardRef(({className:a,variant:r,size:t,glass:g,...G},D)=>{const y=g?"glass":r;return e.jsx(F.div,{className:d("relative w-full overflow-auto",y==="glass"&&"rounded-xl border border-white/20 dark:border-white/10"),variants:E,initial:"hidden",animate:"visible",children:e.jsx("table",{ref:D,className:d(U({variant:y,size:t}),a),...G})})});i.displayName="Table";const c=n.forwardRef(({className:a,...r},t)=>e.jsx("thead",{ref:t,className:d("[&_tr]:border-b",a),...r}));c.displayName="TableHeader";const m=n.forwardRef(({className:a,...r},t)=>e.jsx("tbody",{ref:t,className:d("[&_tr:last-child]:border-0",a),...r}));m.displayName="TableBody";const V=n.forwardRef(({className:a,...r},t)=>e.jsx("tfoot",{ref:t,className:d("bg-primary font-medium text-primary-foreground",a),...r}));V.displayName="TableFooter";const o=n.forwardRef(({className:a,glass:r,...t},g)=>e.jsx("tr",{ref:g,className:d("border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted",r&&"border-white/10 dark:border-white/5 hover:bg-white/5 dark:hover:bg-white/5",a),...t}));o.displayName="TableRow";const l=n.forwardRef(({className:a,...r},t)=>e.jsx("th",{ref:t,className:d("h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0",a),...r}));l.displayName="TableHead";const s=n.forwardRef(({className:a,...r},t)=>e.jsx("td",{ref:t,className:d("p-4 align-middle [&:has([role=checkbox])]:pr-0",a),...r}));s.displayName="TableCell";const b=n.forwardRef(({className:a,...r},t)=>e.jsx("caption",{ref:t,className:d("mt-4 text-sm text-muted-foreground",a),...r}));b.displayName="TableCaption";i.__docgenInfo={description:"",methods:[],displayName:"Table",props:{glass:{required:!1,tsType:{name:"boolean"},description:""}},composes:["VariantProps"]};c.__docgenInfo={description:"",methods:[],displayName:"TableHeader"};m.__docgenInfo={description:"",methods:[],displayName:"TableBody"};V.__docgenInfo={description:"",methods:[],displayName:"TableFooter"};l.__docgenInfo={description:"",methods:[],displayName:"TableHead"};o.__docgenInfo={description:"",methods:[],displayName:"TableRow",props:{glass:{required:!1,tsType:{name:"boolean"},description:""}}};s.__docgenInfo={description:"",methods:[],displayName:"TableCell"};b.__docgenInfo={description:"",methods:[],displayName:"TableCaption"};const K={title:"UI/Table",component:i,parameters:{layout:"centered"},tags:["autodocs"]},T=[{invoice:"INV001",paymentStatus:"Paid",totalAmount:"$250.00",paymentMethod:"Credit Card"},{invoice:"INV002",paymentStatus:"Pending",totalAmount:"$150.00",paymentMethod:"PayPal"},{invoice:"INV003",paymentStatus:"Unpaid",totalAmount:"$350.00",paymentMethod:"Bank Transfer"},{invoice:"INV004",paymentStatus:"Paid",totalAmount:"$450.00",paymentMethod:"Credit Card"},{invoice:"INV005",paymentStatus:"Paid",totalAmount:"$550.00",paymentMethod:"PayPal"}],p={render:()=>e.jsxs(i,{className:"w-[500px]",children:[e.jsx(b,{children:"A list of your recent invoices."}),e.jsx(c,{children:e.jsxs(o,{children:[e.jsx(l,{className:"w-[100px]",children:"Invoice"}),e.jsx(l,{children:"Status"}),e.jsx(l,{children:"Method"}),e.jsx(l,{className:"text-right",children:"Amount"})]})}),e.jsx(m,{children:T.map(a=>e.jsxs(o,{children:[e.jsx(s,{className:"font-medium",children:a.invoice}),e.jsx(s,{children:a.paymentStatus}),e.jsx(s,{children:a.paymentMethod}),e.jsx(s,{className:"text-right",children:a.totalAmount})]},a.invoice))})]})},h={render:()=>e.jsxs(i,{className:"w-[500px]",glass:!0,children:[e.jsx(b,{children:"A list of your recent invoices."}),e.jsx(c,{children:e.jsxs(o,{glass:!0,children:[e.jsx(l,{className:"w-[100px]",children:"Invoice"}),e.jsx(l,{children:"Status"}),e.jsx(l,{children:"Method"}),e.jsx(l,{className:"text-right",children:"Amount"})]})}),e.jsx(m,{children:T.map(a=>e.jsxs(o,{glass:!0,children:[e.jsx(s,{className:"font-medium",children:a.invoice}),e.jsx(s,{children:a.paymentStatus}),e.jsx(s,{children:a.paymentMethod}),e.jsx(s,{className:"text-right",children:a.totalAmount})]},a.invoice))})]}),parameters:{backgrounds:{default:"gradient"}}},x={name:"Glass (CSS class)",render:()=>e.jsx("div",{className:"w-[500px] glass-panel rounded-lg p-4",children:e.jsxs(i,{children:[e.jsx(c,{children:e.jsxs(o,{className:"border-white/20",children:[e.jsx(l,{className:"w-[100px]",children:"Invoice"}),e.jsx(l,{children:"Status"}),e.jsx(l,{children:"Method"}),e.jsx(l,{className:"text-right",children:"Amount"})]})}),e.jsx(m,{children:T.slice(0,3).map(a=>e.jsxs(o,{className:"border-white/10",children:[e.jsx(s,{className:"font-medium",children:a.invoice}),e.jsx(s,{children:a.paymentStatus}),e.jsx(s,{children:a.paymentMethod}),e.jsx(s,{className:"text-right",children:a.totalAmount})]},a.invoice))})]})}),parameters:{backgrounds:{default:"gradient"}}},u={render:()=>e.jsxs(i,{className:"w-[500px]",children:[e.jsx(b,{children:"A list of your recent invoices."}),e.jsx(c,{children:e.jsxs(o,{children:[e.jsx(l,{className:"w-[100px]",children:"Invoice"}),e.jsx(l,{children:"Status"}),e.jsx(l,{children:"Method"}),e.jsx(l,{className:"text-right",children:"Amount"})]})}),e.jsx(m,{children:T.map(a=>e.jsxs(o,{children:[e.jsx(s,{className:"font-medium",children:a.invoice}),e.jsx(s,{children:a.paymentStatus}),e.jsx(s,{children:a.paymentMethod}),e.jsx(s,{className:"text-right",children:a.totalAmount})]},a.invoice))})]}),parameters:{backgrounds:{default:"dark"}}},N={render:()=>e.jsxs(i,{className:"w-[500px]",glass:!0,children:[e.jsx(b,{children:"A list of your recent invoices."}),e.jsx(c,{children:e.jsxs(o,{glass:!0,children:[e.jsx(l,{className:"w-[100px]",children:"Invoice"}),e.jsx(l,{children:"Status"}),e.jsx(l,{children:"Method"}),e.jsx(l,{className:"text-right",children:"Amount"})]})}),e.jsx(m,{children:T.map(a=>e.jsxs(o,{glass:!0,children:[e.jsx(s,{className:"font-medium",children:a.invoice}),e.jsx(s,{children:a.paymentStatus}),e.jsx(s,{children:a.paymentMethod}),e.jsx(s,{className:"text-right",children:a.totalAmount})]},a.invoice))})]}),parameters:{backgrounds:{default:"dark"}}};var j,f,v;p.parameters={...p.parameters,docs:{...(j=p.parameters)==null?void 0:j.docs,source:{originalSource:`{
  render: () => <Table className="w-[500px]">\r
      <TableCaption>A list of your recent invoices.</TableCaption>\r
      <TableHeader>\r
        <TableRow>\r
          <TableHead className="w-[100px]">Invoice</TableHead>\r
          <TableHead>Status</TableHead>\r
          <TableHead>Method</TableHead>\r
          <TableHead className="text-right">Amount</TableHead>\r
        </TableRow>\r
      </TableHeader>\r
      <TableBody>\r
        {invoices.map(invoice => <TableRow key={invoice.invoice}>\r
            <TableCell className="font-medium">{invoice.invoice}</TableCell>\r
            <TableCell>{invoice.paymentStatus}</TableCell>\r
            <TableCell>{invoice.paymentMethod}</TableCell>\r
            <TableCell className="text-right">{invoice.totalAmount}</TableCell>\r
          </TableRow>)}\r
      </TableBody>\r
    </Table>
}`,...(v=(f=p.parameters)==null?void 0:f.docs)==null?void 0:v.source}}};var w,C,H;h.parameters={...h.parameters,docs:{...(w=h.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: () => <Table className="w-[500px]" glass>\r
      <TableCaption>A list of your recent invoices.</TableCaption>\r
      <TableHeader>\r
        <TableRow glass>\r
          <TableHead className="w-[100px]">Invoice</TableHead>\r
          <TableHead>Status</TableHead>\r
          <TableHead>Method</TableHead>\r
          <TableHead className="text-right">Amount</TableHead>\r
        </TableRow>\r
      </TableHeader>\r
      <TableBody>\r
        {invoices.map(invoice => <TableRow key={invoice.invoice} glass>\r
            <TableCell className="font-medium">{invoice.invoice}</TableCell>\r
            <TableCell>{invoice.paymentStatus}</TableCell>\r
            <TableCell>{invoice.paymentMethod}</TableCell>\r
            <TableCell className="text-right">{invoice.totalAmount}</TableCell>\r
          </TableRow>)}\r
      </TableBody>\r
    </Table>,
  parameters: {
    backgrounds: {
      default: 'gradient'
    }
  }
}`,...(H=(C=h.parameters)==null?void 0:C.docs)==null?void 0:H.source}}};var S,A,R;x.parameters={...x.parameters,docs:{...(S=x.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Glass (CSS class)',
  render: () => <div className="w-[500px] glass-panel rounded-lg p-4">\r
      <Table>\r
        <TableHeader>\r
          <TableRow className="border-white/20">\r
            <TableHead className="w-[100px]">Invoice</TableHead>\r
            <TableHead>Status</TableHead>\r
            <TableHead>Method</TableHead>\r
            <TableHead className="text-right">Amount</TableHead>\r
          </TableRow>\r
        </TableHeader>\r
        <TableBody>\r
          {invoices.slice(0, 3).map(invoice => <TableRow key={invoice.invoice} className="border-white/10">\r
              <TableCell className="font-medium">{invoice.invoice}</TableCell>\r
              <TableCell>{invoice.paymentStatus}</TableCell>\r
              <TableCell>{invoice.paymentMethod}</TableCell>\r
              <TableCell className="text-right">{invoice.totalAmount}</TableCell>\r
            </TableRow>)}\r
        </TableBody>\r
      </Table>\r
    </div>,
  parameters: {
    backgrounds: {
      default: 'gradient'
    }
  }
}`,...(R=(A=x.parameters)==null?void 0:A.docs)==null?void 0:R.source}}};var k,M,_;u.parameters={...u.parameters,docs:{...(k=u.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: () => <Table className="w-[500px]">\r
      <TableCaption>A list of your recent invoices.</TableCaption>\r
      <TableHeader>\r
        <TableRow>\r
          <TableHead className="w-[100px]">Invoice</TableHead>\r
          <TableHead>Status</TableHead>\r
          <TableHead>Method</TableHead>\r
          <TableHead className="text-right">Amount</TableHead>\r
        </TableRow>\r
      </TableHeader>\r
      <TableBody>\r
        {invoices.map(invoice => <TableRow key={invoice.invoice}>\r
            <TableCell className="font-medium">{invoice.invoice}</TableCell>\r
            <TableCell>{invoice.paymentStatus}</TableCell>\r
            <TableCell>{invoice.paymentMethod}</TableCell>\r
            <TableCell className="text-right">{invoice.totalAmount}</TableCell>\r
          </TableRow>)}\r
      </TableBody>\r
    </Table>,
  parameters: {
    backgrounds: {
      default: 'dark'
    }
  }
}`,...(_=(M=u.parameters)==null?void 0:M.docs)==null?void 0:_.source}}};var I,B,P;N.parameters={...N.parameters,docs:{...(I=N.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render: () => <Table className="w-[500px]" glass>\r
      <TableCaption>A list of your recent invoices.</TableCaption>\r
      <TableHeader>\r
        <TableRow glass>\r
          <TableHead className="w-[100px]">Invoice</TableHead>\r
          <TableHead>Status</TableHead>\r
          <TableHead>Method</TableHead>\r
          <TableHead className="text-right">Amount</TableHead>\r
        </TableRow>\r
      </TableHeader>\r
      <TableBody>\r
        {invoices.map(invoice => <TableRow key={invoice.invoice} glass>\r
            <TableCell className="font-medium">{invoice.invoice}</TableCell>\r
            <TableCell>{invoice.paymentStatus}</TableCell>\r
            <TableCell>{invoice.paymentMethod}</TableCell>\r
            <TableCell className="text-right">{invoice.totalAmount}</TableCell>\r
          </TableRow>)}\r
      </TableBody>\r
    </Table>,
  parameters: {
    backgrounds: {
      default: 'dark'
    }
  }
}`,...(P=(B=N.parameters)==null?void 0:B.docs)==null?void 0:P.source}}};const Q=["Default","Glass","GlassLegacy","DarkMode","GlassDark"];export{u as DarkMode,p as Default,h as Glass,N as GlassDark,x as GlassLegacy,Q as __namedExportsOrder,K as default};
