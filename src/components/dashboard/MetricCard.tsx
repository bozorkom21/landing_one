type Props={label:string;value:string;delta:string};
export default function MetricCard({label,value,delta}:Props){return <article className="panel metric"><small>{label}</small><strong>{value}</strong><span className={delta.startsWith('−')?'negative':'positive'}>{delta}</span></article>}
