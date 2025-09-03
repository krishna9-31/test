
import { all } from 'axios';
import {companydata as mockdata} from '../mockdata.js'
import {v4 as uuid4} from 'uuid'


export const getproducts = async (req, res) => {
  try {
    const { category } = req.params;
    let { n = 10, sort = "price", order = "desc", minprice = 60000, maxprice = 100000,page=1 } = req.query;

    // Convert query params to numbers
    n = Number(n);
    minprice = Number(minprice);
    maxprice = Number(maxprice);

    let allProducts = [];
    for (const company in mockdata) {
      const companyProducts = mockdata[company].map((p) => ({
        ...p,
        uid: uuid4(),
        company: company,
      }));
      allProducts = allProducts.concat(companyProducts);
    }

    const filterdprod = allProducts.filter(
      (p) => p.price >= minprice && p.price <= maxprice
    );

    //sorting
   filterdprod.sort((a,b)=>{
    if(sort==='price')
    {
        return order==='desc'?b.price-a.price:a.price-b.price 
    }
    else if(sort==='rating')
    {
         return order==='desc'?b.rating-a.rating:a.rating-b.rating 
    }
    else if(sort==='discount')
    {
        return order==='desc'?b.discount-a.discount:a.discount-b.discount
    }
    else{
        return 0
    }
   })

   //pagination
   const perpage=parseInt(n)
   const currentpage=parseInt(page)
   const start=(currentpage-1)*perpage
   const end=start+perpage 
   const pagination=filterdprod.slice(start,end);


    res.json({
        total:filterdprod.length,
        page:currentpage,   
        perpage,
        products:pagination
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
