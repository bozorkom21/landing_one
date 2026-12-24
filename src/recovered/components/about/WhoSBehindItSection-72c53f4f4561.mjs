import {createElement} from 'react';
import {readFileSync} from 'node:fs';
import RawFragment from "../../runtime/RawFragment.mjs";
export default function WhoSBehindItSection(){return createElement(RawFragment,{html:readFileSync(new URL("./WhoSBehindItSection-72c53f4f4561.html",import.meta.url),'utf8')});}
