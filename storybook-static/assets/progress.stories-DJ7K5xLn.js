import{P as h,F as e}from"./iframe-BDz24H4m.js";import{c as re}from"./index-Cvcu6ybi.js";import{P as X}from"./index-cC32bGNE.js";import{a as B}from"./utils-DclmTqRz.js";import{m as H,g as se}from"./motion-DWBjWrEX.js";import"./preload-helper-C1FmrZbK.js";import"./index-aFKaVgUN.js";import"./index-BBBE57uZ.js";import"./index-cB7CKKJ6.js";var j="Progress",y=100,[ae]=re(j),[te,oe]=ae(j),J=h.forwardRef((r,s)=>{const{__scopeProgress:n,value:t=null,max:a,getValueLabel:P=ne,...u}=r;(a||a===0)&&!C(a)&&console.error(le(`${a}`,"Progress"));const o=C(a)?a:y;t!==null&&!b(t,o)&&console.error(ie(`${t}`,"Progress"));const l=b(t,o)?t:null,ee=N(l)?P(l,o):void 0;return e.jsx(te,{scope:n,value:l,max:o,children:e.jsx(X.div,{"aria-valuemax":o,"aria-valuemin":0,"aria-valuenow":N(l)?l:void 0,"aria-valuetext":ee,role:"progressbar","data-state":Y(l,o),"data-value":l??void 0,"data-max":o,...u,ref:s})})});J.displayName=j;var K="ProgressIndicator",Q=h.forwardRef((r,s)=>{const{__scopeProgress:n,...t}=r,a=oe(K,n);return e.jsx(X.div,{"data-state":Y(a.value,a.max),"data-value":a.value??void 0,"data-max":a.max,...t,ref:s})});Q.displayName=K;function ne(r,s){return`${Math.round(r/s*100)}%`}function Y(r,s){return r==null?"indeterminate":r===s?"complete":"loading"}function N(r){return typeof r=="number"}function C(r){return N(r)&&!isNaN(r)&&r>0}function b(r,s){return N(r)&&!isNaN(r)&&r<=s&&r>=0}function le(r,s){return`Invalid prop \`max\` of value \`${r}\` supplied to \`${s}\`. Only numbers greater than 0 are valid max values. Defaulting to \`${y}\`.`}function ie(r,s){return`Invalid prop \`value\` of value \`${r}\` supplied to \`${s}\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or ${y} if no \`max\` prop is set)
  - \`null\` or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`}var Z=J,ce=Q;const c=h.forwardRef(({className:r,value:s,...n},t)=>e.jsx(Z,{ref:t,className:B("relative h-4 w-full overflow-hidden rounded-full bg-secondary glass",r),...n,children:e.jsx(ce,{asChild:!0,children:e.jsx(H.div,{className:"h-full w-full flex-1 bg-primary",style:{transform:`translateX(-${100-(s||0)}%)`},layout:!0})})}));c.displayName=Z.displayName;const i=h.forwardRef(({value:r=0,size:s=40,strokeWidth:n=4,className:t,children:a},P)=>{const u=(s-n)/2,o=u*2*Math.PI,l=o-r/100*o;return e.jsxs("div",{className:B("relative inline-flex items-center justify-center",t),children:[e.jsxs("svg",{ref:P,width:s,height:s,className:"-rotate-90 transform",children:[e.jsx("circle",{cx:s/2,cy:s/2,r:u,fill:"none",stroke:"currentColor",strokeWidth:n,className:"text-secondary"}),e.jsx(H.circle,{cx:s/2,cy:s/2,r:u,fill:"none",stroke:"currentColor",strokeWidth:n,strokeLinecap:"round",className:"text-primary",animate:{strokeDashoffset:l},transition:se})]}),a&&e.jsx("div",{className:"absolute inset-0 flex items-center justify-center",children:a})]})});i.displayName="CircularProgress";c.__docgenInfo={description:"",methods:[]};i.__docgenInfo={description:"",methods:[],displayName:"CircularProgress",props:{value:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"0",computed:!1}},size:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"40",computed:!1}},strokeWidth:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"4",computed:!1}},className:{required:!1,tsType:{name:"string"},description:""},children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""}}};const he={title:"UI/Progress",component:c,parameters:{layout:"centered"},tags:["autodocs"]},d={args:{value:50,className:"w-[300px]"}},m={args:{value:100,className:"w-[300px]"}},p={args:{value:0,className:"w-[300px]"}},v={render:()=>e.jsxs("div",{className:"w-[300px] space-y-2",children:[e.jsxs("div",{className:"flex justify-between text-sm",children:[e.jsx("span",{children:"Uploading..."}),e.jsx("span",{children:"75%"})]}),e.jsx(c,{value:75})]})},x={render:()=>e.jsxs("div",{className:"flex gap-8",children:[e.jsx(i,{value:0,size:60,children:e.jsx("span",{className:"text-sm",children:"0%"})}),e.jsx(i,{value:50,size:60,children:e.jsx("span",{className:"text-sm",children:"50%"})}),e.jsx(i,{value:100,size:60,children:e.jsx("span",{className:"text-sm",children:"100%"})})]})},f={render:()=>e.jsxs("div",{className:"flex items-center gap-4",children:[e.jsx(i,{value:75,size:40,strokeWidth:3}),e.jsx(i,{value:75,size:60,strokeWidth:4}),e.jsx(i,{value:75,size:80,strokeWidth:5})]})},g={render:()=>e.jsxs("div",{className:"w-[300px] space-y-4",children:[e.jsx(c,{value:30}),e.jsx(c,{value:60}),e.jsx(c,{value:90})]}),parameters:{backgrounds:{default:"dark"}}};var w,k,S;d.parameters={...d.parameters,docs:{...(w=d.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    value: 50,
    className: 'w-[300px]'
  }
}`,...(S=(k=d.parameters)==null?void 0:k.docs)==null?void 0:S.source}}};var I,R,_;m.parameters={...m.parameters,docs:{...(I=m.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    value: 100,
    className: 'w-[300px]'
  }
}`,...(_=(R=m.parameters)==null?void 0:R.docs)==null?void 0:_.source}}};var E,$,z;p.parameters={...p.parameters,docs:{...(E=p.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    value: 0,
    className: 'w-[300px]'
  }
}`,...(z=($=p.parameters)==null?void 0:$.docs)==null?void 0:z.source}}};var D,M,V;v.parameters={...v.parameters,docs:{...(D=v.parameters)==null?void 0:D.docs,source:{originalSource:`{
  render: () => <div className="w-[300px] space-y-2">\r
      <div className="flex justify-between text-sm">\r
        <span>Uploading...</span>\r
        <span>75%</span>\r
      </div>\r
      <Progress value={75} />\r
    </div>
}`,...(V=(M=v.parameters)==null?void 0:M.docs)==null?void 0:V.source}}};var T,L,W;x.parameters={...x.parameters,docs:{...(T=x.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: () => <div className="flex gap-8">\r
      <CircularProgress value={0} size={60}>\r
        <span className="text-sm">0%</span>\r
      </CircularProgress>\r
      <CircularProgress value={50} size={60}>\r
        <span className="text-sm">50%</span>\r
      </CircularProgress>\r
      <CircularProgress value={100} size={60}>\r
        <span className="text-sm">100%</span>\r
      </CircularProgress>\r
    </div>
}`,...(W=(L=x.parameters)==null?void 0:L.docs)==null?void 0:W.source}}};var q,A,O;f.parameters={...f.parameters,docs:{...(q=f.parameters)==null?void 0:q.docs,source:{originalSource:`{
  render: () => <div className="flex items-center gap-4">\r
      <CircularProgress value={75} size={40} strokeWidth={3} />\r
      <CircularProgress value={75} size={60} strokeWidth={4} />\r
      <CircularProgress value={75} size={80} strokeWidth={5} />\r
    </div>
}`,...(O=(A=f.parameters)==null?void 0:A.docs)==null?void 0:O.source}}};var U,F,G;g.parameters={...g.parameters,docs:{...(U=g.parameters)==null?void 0:U.docs,source:{originalSource:`{
  render: () => <div className="w-[300px] space-y-4">\r
      <Progress value={30} />\r
      <Progress value={60} />\r
      <Progress value={90} />\r
    </div>,
  parameters: {
    backgrounds: {
      default: 'dark'
    }
  }
}`,...(G=(F=g.parameters)==null?void 0:F.docs)==null?void 0:G.source}}};const Pe=["Default","Complete","Empty","WithLabel","Circular","CircularSizes","DarkMode"];export{x as Circular,f as CircularSizes,m as Complete,g as DarkMode,d as Default,p as Empty,v as WithLabel,Pe as __namedExportsOrder,he as default};
