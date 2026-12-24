import {createElement} from 'react';
import {readFileSync} from 'node:fs';
import RawFragment from "../../runtime/RawFragment.mjs";
export default function TalkToAPersonWhoUsesSection(){return createElement(RawFragment,{html:readFileSync(new URL("./TalkToAPersonWhoUsesSection-1616e7faf244.html",import.meta.url),'utf8')});}
