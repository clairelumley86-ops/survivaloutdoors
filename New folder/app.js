
function getCart(){return JSON.parse(localStorage.getItem('cart_v2')||'[]');}
function saveCart(cart){localStorage.setItem('cart_v2',JSON.stringify(cart));updateCount();}

function addToCart(name,price){
 let cart=getCart();
 let item=cart.find(x=>x.name===name);
 if(item){item.qty++;}
 else{cart.push({name,price,qty:1});}
 saveCart(cart);
 alert(name+' added to cart');
}

function updateCount(){
 let el=document.getElementById('count');
 if(el){
   let total=getCart().reduce((a,b)=>a+b.qty,0);
   el.textContent=total;
 }
}

function renderCart(){
 let wrap=document.getElementById('cartItems');
 if(!wrap) return;

 let cart=getCart();
 wrap.innerHTML='';
 let subtotal=0;

 cart.forEach((item,index)=>{
   subtotal += item.price * item.qty;

   let div=document.createElement('div');
   div.className='cart-item';
   div.innerHTML=`
   <div>
     <strong>${item.name}</strong><br>
     £${item.price.toFixed(2)} each
   </div>
   <div class="qty">
     <button onclick="changeQty(${index},-1)">-</button>
     <span>${item.qty}</span>
     <button onclick="changeQty(${index},1)">+</button>
     <button onclick="removeItem(${index})">Remove</button>
   </div>`;
   wrap.appendChild(div);
 });

 let shipping = cart.length ? 4.99 : 0;
 document.getElementById('subtotal').textContent=subtotal.toFixed(2);
 document.getElementById('shipping').textContent=shipping.toFixed(2);
 document.getElementById('total').textContent=(subtotal+shipping).toFixed(2);
}

function changeQty(index,amount){
 let cart=getCart();
 cart[index].qty += amount;
 if(cart[index].qty <= 0){ cart.splice(index,1); }
 saveCart(cart);
 renderCart();
}

function removeItem(index){
 let cart=getCart();
 cart.splice(index,1);
 saveCart(cart);
 renderCart();
}

function emptyCart(){
 saveCart([]);
 renderCart();
}

function placeOrder(e){
 e.preventDefault();
 localStorage.removeItem('cart_v2');
 document.getElementById('msg').textContent='Order placed successfully (demo mode).';
}

updateCount();
renderCart();


const STOCK_KEY='so_stock';
function getStock(){
 let s=JSON.parse(localStorage.getItem(STOCK_KEY)||'null');
 if(!s){s={'Fire Striker':25,'Leather Strop':18,'Bushcraft Bundle':10};localStorage.setItem(STOCK_KEY,JSON.stringify(s));}
 return s;
}
function renderStocks(){
 let s=getStock();
 let a=document.getElementById('stock-fire'); if(a) a.textContent='Stock: '+s['Fire Striker'];
 let b=document.getElementById('stock-strop'); if(b) b.textContent='Stock: '+s['Leather Strop'];
 let c=document.getElementById('stock-bundle'); if(c) c.textContent='Stock: '+s['Bushcraft Bundle'];
}
const _oldAdd=addToCart;
addToCart=function(name,price){
 let s=getStock(); let current=(getCart().find(x=>x.name===name)?.qty)||0;
 if((s[name]||0)<=current){alert('Out of stock or stock limit reached');return;}
 _oldAdd(name,price);
}
function adminLogin(){
 let p=document.getElementById('pw'); if(!p) return;
 if(p.value==='survival123'){document.getElementById('login').style.display='none';document.getElementById('adminPanel').style.display='block';renderAdmin();}
 else alert('Incorrect password');
}
function renderAdmin(){
 let s=getStock(), wrap=document.getElementById('stockList'); if(!wrap) return;
 wrap.innerHTML='';
 Object.keys(s).forEach(k=>{wrap.innerHTML+=`<p>${k}: <input id="stk_${k}" value="${s[k]}" type="number"></p>`;});
 let orders=document.getElementById('orders');
 if(orders) orders.innerHTML=localStorage.getItem('so_orders')||'No orders yet';
}
function saveStock(){
 let s=getStock();
 Object.keys(s).forEach(k=>{s[k]=parseInt(document.getElementById('stk_'+k).value||0);});
 localStorage.setItem(STOCK_KEY,JSON.stringify(s)); alert('Stock saved');
}
const _oldPlace=placeOrder;
placeOrder=function(e){
 e.preventDefault();
 let cart=getCart();
 let s=getStock();
 cart.forEach(i=>{s[i.name]=Math.max(0,(s[i.name]||0)-i.qty);});
 localStorage.setItem(STOCK_KEY,JSON.stringify(s));
 localStorage.setItem('so_orders','Latest Order: '+cart.map(i=>i.name+' x'+i.qty).join(', '));
 _oldPlace(e);
}
renderStocks();


function getProducts(){return JSON.parse(localStorage.getItem('products')||'[{"name":"Fire Striker","price":19.99,"stock":25},{"name":"Leather Strop","price":24.99,"stock":18},{"name":"Bushcraft Bundle","price":39.99,"stock":10}]');}
function saveProducts(p){localStorage.setItem('products',JSON.stringify(p));}
function addProductAdmin(){
 let p=getProducts();
 p.push({name:document.getElementById('newName').value,price:parseFloat(document.getElementById('newPrice').value||0),stock:parseInt(document.getElementById('newStock').value||0)});
 saveProducts(p); alert('Product added');
}
