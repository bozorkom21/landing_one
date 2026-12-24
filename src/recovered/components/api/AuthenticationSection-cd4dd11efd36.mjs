import {createElement} from 'react';
import {readFileSync} from 'node:fs';
import RawFragment from "../../runtime/RawFragment.mjs";
export default function AuthenticationSection(){return createElement(RawFragment,{html:readFileSync(new URL("./AuthenticationSection-cd4dd11efd36.html",import.meta.url),'utf8')});}
