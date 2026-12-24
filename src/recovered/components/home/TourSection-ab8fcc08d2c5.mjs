import {createElement} from 'react';
import {readFileSync} from 'node:fs';
import RawFragment from "../../runtime/RawFragment.mjs";
export default function TourSection(){return createElement(RawFragment,{html:readFileSync(new URL("./TourSection-ab8fcc08d2c5.html",import.meta.url),'utf8')});}
