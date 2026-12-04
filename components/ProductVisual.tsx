import ReferencePhoto from './ReferencePhoto';
import {approvedProductImages,referenceProductImages} from '../lib/product-images';
export default function ProductVisual({slug,name,linked=false,hero=false}:{slug:string;name:string;linked?:boolean;hero?:boolean}){
 const actual=approvedProductImages[slug],ref=referenceProductImages[slug];
 if(actual)return <figure className={'productActual '+(hero?'productActualHero':'')}><img src={actual.src} alt={actual.alt} loading={hero?'eager':'lazy'}/><figcaption>{actual.credit}</figcaption></figure>;
 if(ref)return <ReferencePhoto sector={ref} linked={linked} hero={hero} contain/>;
 return <div className={'productTextVisual '+(hero?'productTextVisualHero':'')}><span className="micro">BUILD-TO-PRINT / COMPONENT FAMILY</span><div className="productTextRule"/><strong>{name}</strong><span className="productTextCaption">Drawing-based quotation · Photo pending</span></div>;
}