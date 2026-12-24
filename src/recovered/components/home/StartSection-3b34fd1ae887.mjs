import {createElement} from 'react';
import {readFileSync} from 'node:fs';
import RawFragment from "../../runtime/RawFragment.mjs";
export default function StartSection(){return createElement(RawFragment,{html:readFileSync(new URL("./StartSection-3b34fd1ae887.html",import.meta.url),'utf8')});}
