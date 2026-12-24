import {createElement} from 'react';
import {readFileSync} from 'node:fs';
import RawFragment from "../../runtime/RawFragment.mjs";
export default function TopSection(){return createElement(RawFragment,{html:readFileSync(new URL("./TopSection-04d52e93803a.html",import.meta.url),'utf8')});}
