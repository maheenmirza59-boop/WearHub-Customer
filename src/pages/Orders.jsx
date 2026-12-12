import React from 'react';
import {groups,cats,products,money,links} from '../data/catalog.js';
import {Pic,Upload} from '../components/Media.jsx';
export default function Orders({page,go,cat,K,q,Q,sort,J,photo,F,result,R,selected,I,size,Z,cart,C,wish,W,closet,D,plans,P,polls,V,orders,O,user,U,add,toggle,total,link,cards,form,input,choose,p}){return <><h1>My orders</h1>{orders.map(o=><div className="tile" key={o.id}>#{o.id} · Demo pending · {money(o.total)}{o.items.map(p=><p key={p.key}>{p.name}</p>)}</div>)}</>;}
