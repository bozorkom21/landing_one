import {createElement} from 'react';
import {readFileSync} from 'node:fs';
import RawFragment from "../../runtime/RawFragment.mjs";
export default function IncidentHistorySection(){return createElement(RawFragment,{html:readFileSync(new URL("./IncidentHistorySection-ee39f9187bf4.html",import.meta.url),'utf8')});}
