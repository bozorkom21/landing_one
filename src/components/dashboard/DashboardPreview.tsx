import { metrics } from '../../data/dashboard';
import DashboardSidebar from './DashboardSidebar';
import MetricCard from './MetricCard';
import ActiveUsersChart from './ActiveUsersChart';
import ActivationTable from './ActivationTable';
export default function DashboardPreview(){return <section id="demo" className="dashboard" aria-label="Illustrative product dashboard"><DashboardSidebar/><div className="dashboard-main"><div className="dashboard-top"><span>Search metrics, users, events…</span><span>12:45PM</span></div><p className="positive">Live · 1,284 online right now</p><p>Zami Holmes · Product lead</p><small>Workspace · Web app</small><h2>Weekly overview</h2><div className="metrics">{metrics.map(([label,value,delta])=><MetricCard key={label} {...{label,value,delta}}/>)}</div><ActiveUsersChart/><ActivationTable/></div></section>}
