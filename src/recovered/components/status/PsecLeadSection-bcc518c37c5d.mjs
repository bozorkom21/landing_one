import {createElement} from 'react';
import {readFileSync} from 'node:fs';
import RawFragment from "../../runtime/RawFragment.mjs";
export default function PsecLeadSection(){return createElement(RawFragment,{html:readFileSync(new URL("./PsecLeadSection-bcc518c37c5d.html",import.meta.url),'utf8')});}
