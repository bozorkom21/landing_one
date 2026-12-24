// Visible demo values, not live analytics.
export const metrics = [['Weekly active','48,210','+12.4%'],['Activation rate','32.1%','+3.8pp'],['Net revenue','$184.6k','−1.2%']] as const;
export const activationPaths = [
 ['Docs → template gallery → first board','18,402','4m 12s','+8.1%','41.2%'],
 ['Invite link → shared board → first comment','11,285','2m 48s','+12.6%','28.8%'],
 ['In-app search → saved report → alert','7,940','6m 05s','−2.4%','19.4%'],
 ['Import CSV → first chart → shared link','4,116','9m 31s','+3.9%','10.6%']
];
export const funnel = [['Visited site','128,400',100],['Created account','41,220',32.1],['Activated','18,940',14.7],['Upgraded to paid','6,110',4.8]] as const;
export const retention = [
 ['Jun 30',100,58,46,41,38,36,35],['Jul 7',100,61,49,44,41,39],['Jul 14',100,64,52,47,44],['Jul 21',100,55,41,34],['Jul 28',100,66,54],['Aug 4',100,69]
] as const;
