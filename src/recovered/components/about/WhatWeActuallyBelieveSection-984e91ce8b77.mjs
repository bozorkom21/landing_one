import {createElement} from 'react';
import {readFileSync} from 'node:fs';
import RawFragment from "../../runtime/RawFragment.mjs";
export default function WhatWeActuallyBelieveSection(){return createElement(RawFragment,{html:readFileSync(new URL("./WhatWeActuallyBelieveSection-984e91ce8b77.html",import.meta.url),'utf8')});}
