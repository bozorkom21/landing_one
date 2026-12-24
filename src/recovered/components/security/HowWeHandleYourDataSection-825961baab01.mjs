import {createElement} from 'react';
import {readFileSync} from 'node:fs';
import RawFragment from "../../runtime/RawFragment.mjs";
export default function HowWeHandleYourDataSection(){return createElement(RawFragment,{html:readFileSync(new URL("./HowWeHandleYourDataSection-825961baab01.html",import.meta.url),'utf8')});}
