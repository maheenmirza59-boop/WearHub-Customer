import React from 'react';
import {groups,cats,products,money,links} from '../data/catalog.js';
import {Pic,Upload} from '../components/Media.jsx';
export default function Bag({page,go,cat,K,q,Q,sort,J,photo,F,result,R,selected,I,size,Z,cart,C,wish,W,closet,D,plans,P,polls,V,orders,O,user,U,add,toggle,total,link,cards,form,input,choose,p}){return <><h1>Your bag</h1>{cart.map(p=><div className="line" key={p.key}>{p.name} · {p.size} · {money(p.price)}<button onClick={()=>C(a=>a.filter(x=>x.key!==p.key))}>Remove</button></div>)}<h2>Total {money(total)}</h2><button disabled={!cart.length} className="primary" onClick={()=>go('Checkout')}>Checkout</button></>;}
