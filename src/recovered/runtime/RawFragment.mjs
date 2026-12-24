import {createElement} from 'react';
// Exact markup adapter: original DOM-driven behaviors require unchanged markup.
export default function RawFragment({html}) { return createElement('template', {'data-recovered-fragment':'' , dangerouslySetInnerHTML:{__html:html}}); }
