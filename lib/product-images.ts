// Add supplier-authorised images by exact product slug. Store files in public/products/.
// Only publish a supplier photo after marketing permission and the depicted part are verified.
export const approvedProductImages:Record<string,{src:string;alt:string;credit:string}>={};
export const referenceProductImages:Record<string,string>={
 'data-centres-server-rack-frames':'empty-rack',
 'data-centres-cable-management-trays':'cable-tray',
 'mining-precision-bushes':'mining',
 'energy-empty-electrical-enclosures':'energy',
 'liquid-cooling-copper-cold-plates':'liquid-cooling',
 'automation-machined-blocks':'automation'
};
