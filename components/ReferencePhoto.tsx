'use client';
import {useState} from 'react';import {photos} from '../lib/reference-photos';import Artwork from './Artwork';
export default function ReferencePhoto({sector,hero=false,index=0,linked=false,contain=false}:{sector:string;hero?:boolean;index?:number;linked?:boolean;contain?:boolean}){
 const p=photos.find(x=>x.sector===sector);const [stage,setStage]=useState(0);
 const fallbackSector=sector==='rack-reference'||sector==='empty-rack'||sector==='cable-tray'?'data-centres':sector==='machining'||sector==='laser'||sector==='forming'?'automation':sector;
 if(!p||stage>=2)return <figure className="referencePhoto"><Artwork sector={fallbackSector} hero={hero} index={index}/><figcaption>Engineering concept · reference illustration</figcaption></figure>;
 const alternate=p.src.includes('/thumb/')?p.src.replace('/thumb/','/').replace(/\/\d+px-[^/]+$/,''):p.src.replace('/commons/','/commons/thumb/')+'/'+(hero?'1280':'640')+'px-'+p.src.split('/').pop();
 return <figure className={'referencePhoto '+(hero?'referenceHero ':'')+(contain?'photoContain':'')}><img src={stage===0?p.src:alternate} alt={p.alt} loading={hero?'eager':'lazy'} decoding="async" referrerPolicy="no-referrer" onError={()=>setStage(v=>v+1)}/><figcaption>{linked?<span>{p.author} · {p.license} · reference</span>:<><a href={p.source} target="_blank" rel="noreferrer">{p.author}</a> · <a href={p.licenseUrl} target="_blank" rel="noreferrer">{p.license}</a> · industry reference</>}</figcaption></figure>;
}