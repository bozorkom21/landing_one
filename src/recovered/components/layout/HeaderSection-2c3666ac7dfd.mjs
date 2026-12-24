import {createElement} from 'react';
import {readFileSync} from 'node:fs';
import RawFragment from "../../runtime/RawFragment.mjs";
export default function HeaderSection(){return createElement(RawFragment,{html:readFileSync(new URL("./HeaderSection-2c3666ac7dfd.html",import.meta.url),'utf8')});}
