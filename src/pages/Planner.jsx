import React from 'react';
import {groups,cats,products,money,links} from '../data/catalog.js';
import {Pic,Upload} from '../components/Media.jsx';
export default function Planner({page,go,cat,K,q,Q,sort,J,photo,F,result,R,selected,I,size,Z,cart,C,wish,W,closet,D,plans,P,polls,V,orders,O,user,U,add,toggle,total,link,cards,form,input,choose,p}){return <><h1>Outfit planner</h1>{form(<>{input('Event')}{input('Date','date')}<label>Outfit<select required name="Outfit">{closet.map(p=><option key={p.id}>{p.name}</option>)}</select></label></>,f=>P(a=>[...a,{...f,id:Date.now()}]),'Schedule outfit')}{plans.map(p=><div className="line" key={p.id}>{p.Event} · {p.Date} · {p.Outfit}<button onClick={()=>P(a=>a.filter(x=>x.id!==p.id))}>Remove</button></div>)}</>;}
