import {createElement} from 'react';
import {readFileSync} from 'node:fs';
import RawFragment from "../../runtime/RawFragment.mjs";
export default function StartSection(){return createElement(RawFragment,{html:readFileSync(new URL("./StartSection-fbf51a6e839d.html",import.meta.url),'utf8')});}
