import {createElement} from 'react';
import {readFileSync} from 'node:fs';
import RawFragment from "../../runtime/RawFragment.mjs";
export default function HowWeWorkSection(){return createElement(RawFragment,{html:readFileSync(new URL("./HowWeWorkSection-8c7e8ce03802.html",import.meta.url),'utf8')});}
