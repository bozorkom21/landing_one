import {createElement} from 'react';
import {readFileSync} from 'node:fs';
import RawFragment from "../../runtime/RawFragment.mjs";
export default function HeaderSection(){return createElement(RawFragment,{html:readFileSync(new URL("./HeaderSection-22a5b5eb3b6c.html",import.meta.url),'utf8')});}
