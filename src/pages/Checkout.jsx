import React from 'react';
import {groups,cats,products,money,links} from '../data/catalog.js';
import {Pic,Upload} from '../components/Media.jsx';
export default function Checkout({page,go,cat,K,q,Q,sort,J,photo,F,result,R,selected,I,size,Z,cart,C,wish,W,closet,D,plans,P,polls,V,orders,O,user,U,add,toggle,total,link,cards,form,input,choose,p}){return <><h1>Checkout</h1>{form(['Name','Phone','Address','City'].map(x=>input(x)),f=>{O(a=>[{id:Date.now(),total,items:cart},...a]);D(a=>[...a,...cart.map(p=>({name:p.name,img:p.img,id:p.key}))]);C([]);go('Orders')},'Place demo COD order · '+money(total))}</>;}
