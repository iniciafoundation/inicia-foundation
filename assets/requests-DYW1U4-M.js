import{c as r,aC as a}from"./index--9nuFn_p.js";/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u=r("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]),s=["ayuda","voluntariado","organizacion","donar","otro"],f=e=>typeof e=="string"&&s.includes(e);function d(e=new Date){const o=t=>String(t).padStart(2,"0"),n=Math.random().toString(36).slice(2,6).toUpperCase();return`INI-${String(e.getFullYear()).slice(2)}${o(e.getMonth()+1)}${o(e.getDate())}-${n}`}function i(e){const o={};for(const[n,t]of Object.entries(e))t===void 0||t===""||(o[n]=Array.isArray(t)?t.join(", "):typeof t=="boolean"?t?"sí":"no":String(t));return o}async function l(e,o=a){if(!o)throw new Error("No endpoint configured");const n=await fetch(o,{method:"POST",body:JSON.stringify(i(e)),headers:{"Content-Type":"text/plain;charset=utf-8"}}),t=await n.json();if(!n.ok||!t||t.ok!==!0)throw new Error(t?.error||`Request failed: ${n.status}`)}export{u as L,i as f,f as i,d as m,l as s};
