// v1. All wavelengths are in nm. Null means absent/unknown, not zero.
export const schemaId = 'atlas.atomic-emission-line.v1';
export const sources = {
  codata: {title:'CODATA 2022 fundamental constants (NIST)', url:'https://physics.nist.gov/cuu/pdf/all.pdf', id:'CODATA:2022:Rydberg-and-mass-ratios'},
  t3: {title:'Wiese & Fuhr (2009), Table 3', url:'https://srd.nist.gov/jpcrdreprint/1.3077727.pdf#page=9', id:'doi:10.1063/1.3077727:table-3'},
  asd: {title:'NIST ASD, isotope-qualified ¹H red-line entry', url:'https://physics.nist.gov/cgi-bin/ASD/lines1.pl?spectra=1H&limits_type=0&low_w=656.27&upp_w=656.29&unit=1&submit=Retrieve+Data&de=0&format=0&line_out=0&en_unit=0&output=0&page_size=15&show_obs_wl=1&show_calc_wl=1&unc_out=1&order_out=0&show_av=2&tsb_value=0&intens_out=on&allowed_out=1&forbid_out=1&conf_out=on&term_out=on&enrg_out=on&J_out=on', id:'NIST:SRD78:1H:656.279-nm-air'},
};
export const transitions = [
  ['balmer-alpha','Balmer α',3,2],
  ['balmer-beta','Balmer β',4,2],
  ['lyman-alpha','Lyman α',2,1],
  ['lyman-beta','Lyman β',3,1],
];
const record = (id,massNumber,transitionId,upper,lower,medium,kind,value,uncertaintyNm,source,synthetic=false) =>
  Object.freeze({id,schema:schemaId,atomicNumber:1,massNumber,ionCharge:0,transitionId,upper,lower,medium,kind,
    wavelengthNm:Number(value),displayValue:value,unit:'nm',uncertaintyNm,source,synthetic});
// Independently calculated reduced-mass hydrogenic model; no database lines.
const R_INF = 10_973_731.568157;
const NUCLEUS_PER_ELECTRON = {1:1836.152673426,2:3670.482967655};
function rydbergNm(a,upper,lower){
  return 1e9*(1+1/NUCLEUS_PER_ELECTRON[a])/(R_INF*(1/lower**2-1/upper**2));
}
export const lines = Object.freeze(transitions.flatMap(([id,,upper,lower])=>[1,2].map(a=>
  record(id+'-'+a,a,id,upper,lower,'vacuum','model',rydbergNm(a,upper,lower).toFixed(3),null,'codata'))));
export function selectLines({massNumber=null,transitionId,medium}, data=lines) {
  return data.filter(x=>x.atomicNumber===1 && (massNumber===null || x.massNumber===massNumber) &&
    (!transitionId || x.transitionId===transitionId) && (!medium || x.medium===medium));
}
export function lookup({wavelengthNm,medium,toleranceNm},data=lines) {
  if(!['air','vacuum'].includes(medium)||!Number.isFinite(wavelengthNm)||wavelengthNm<=0||
     !Number.isFinite(toleranceNm)||toleranceNm<0) return [];
  return data.filter(x=>x.medium===medium && Math.abs(x.wavelengthNm-wavelengthNm)<=toleranceNm)
    .sort((a,b)=>Math.abs(a.wavelengthNm-wavelengthNm)-Math.abs(b.wavelengthNm-wavelengthNm));
}
