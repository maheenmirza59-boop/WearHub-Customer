export const groups=['Women','Men','Kids'],cats=['Unstitched','Ready to Wear','Luxury','Winter','Summer','Western'];const products=groups.flatMap(g=>cats.map((c,i)=>({id:g+i,g,c,name:g+' '+c+' Edit',price:2500+i*500,img:g.toLowerCase()+'-'+(i+1)+'.jpg'})));export const money=n=>'Rs. '+n.toLocaleString();
export {products};
export const links=['Home','Women','Men','Kids','Shop','Virtual Try-On','Snap & Shop','Recommendations','Wardrobe','Planner','Ask a Friend','Wishlist','Bag','Orders','Login','Register'];
