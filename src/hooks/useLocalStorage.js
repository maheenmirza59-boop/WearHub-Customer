import {useState as S} from 'react';
export function store(k,d){const[v,s]=S(()=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}});return[v,x=>s(o=>{const n=typeof x==='function'?x(o):x;try{localStorage.setItem(k,JSON.stringify(n))}catch{alert('Browser storage is full')}return n})]}

