import{c as m,j as s}from"./index-Do1l1d0B.js";/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],h=m("loader-circle",l),r={name:80,email:254,phone:32,message:3e3};function p(e){const t=e.trim();return t.length<=r.email&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t)}function f(e){if(e.length>r.phone||!/^\+?[\d\s().-]+$/.test(e))return!1;const t=e.replace(/[\s().-]/g,"");return/^(?:0[1-9]\d{8}|(?:\+|00)[1-9]\d{7,14})$/.test(t)}async function g(e,t,c,n){const d=String(new FormData(c).get("_gotcha")??"");{if(d)throw new Error("Champ anti-spam renseigné");const o=`mailto:${n.address}?subject=${encodeURIComponent(n.subject)}`,i=`${o}&body=${encodeURIComponent(n.body)}`,a=i.length<=1800;return window.location.assign(a?i:o),a?"email":"copy"}}function j(){return s.jsx("div",{hidden:!0,"aria-hidden":"true",children:s.jsxs("label",{children:["Laisser ce champ vide ",s.jsx("input",{name:"_gotcha",tabIndex:-1,autoComplete:"off"})]})})}export{j as F,h as L,f as a,r as f,p as i,g as s};
