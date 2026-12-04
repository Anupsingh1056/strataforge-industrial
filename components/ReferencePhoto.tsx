'use client';
import {useState} from 'react';import {photos} from '../lib/reference-photos';import Artwork from './Artwork';
export default function ReferencePhoto({sector,hero=false,index=0,linked=false}:{sector:string;hero?:boolean;index?:number;linked?:boolean}){
 const p=photos.find(x=>x.sector===sector);
 const [failed,setFailed]=useState(false);
 if(!p||failed)return <Artwork sector={sector==='rack-reference'?'data-centres':sector} hero={hero} index={index}/>;
 return <figure className={'referencePhoto '+(hero?'referenceHero':'')}><img src={p.src} alt={p.alt} loading={hero?'eager':'lazy'} decoding="async" referrerPolicy="no-referrer" onError={()=>setFailed(true)}/><figcaption>{linked?<span>{p.author} / {p.license} · industry reference</span>:<><a href={p.source} target="_blank" rel="noreferrer">{p.author}</a> / <a href={p.licenseUrl} target="_blank" rel="noreferrer">{p.license}</a> · industry reference</>}</figcaption></figure>;
}