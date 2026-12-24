import {createElement} from 'react';
import {readFileSync} from 'node:fs';
import RawFragment from "../../runtime/RawFragment.mjs";
export default function PsecSection(){return createElement(RawFragment,{html:readFileSync(new URL("./PsecSection-a61214f86004.html",import.meta.url),'utf8')});}
