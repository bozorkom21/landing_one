import {createElement} from 'react';
import {readFileSync} from 'node:fs';
import RawFragment from "../../runtime/RawFragment.mjs";
export default function BoringInTheGoodWaySection(){return createElement(RawFragment,{html:readFileSync(new URL("./BoringInTheGoodWaySection-994b7896fe84.html",import.meta.url),'utf8')});}
