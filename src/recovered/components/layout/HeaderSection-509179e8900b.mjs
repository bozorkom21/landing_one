import {createElement} from 'react';
import {readFileSync} from 'node:fs';
import RawFragment from "../../runtime/RawFragment.mjs";
export default function HeaderSection(){return createElement(RawFragment,{html:readFileSync(new URL("./HeaderSection-509179e8900b.html",import.meta.url),'utf8')});}
