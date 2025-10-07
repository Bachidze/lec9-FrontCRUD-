"use client"

import axios from "axios";
import { useEffect, useState } from "react";
import Create from "./components/Create";

interface ProductsInterface {
  name:string,
  price:number,
  category:string,
  description:string,
_id:string
}

export default function Home() {
  const [products,setProducts] = useState<ProductsInterface[]>([])
  const [popUp,setPopUp] = useState(false)
  const [updateId,setUpdateId] = useState("")

  async function fetchProducts() {
    try {
      let res = await axios.get("http://localhost:3001/products")
      setProducts(res.data)
    } catch (error) {
      console.log(error,"fetchError")
    }
  }

  useEffect(() => {
    fetchProducts()
  },[popUp])
  
  async function handleDelete(id:string) {
    try {
      await axios.delete(`http://localhost:3001/products/${id}`)
      setProducts(prev => prev.filter(el => el._id !== id))
    } catch (error) {
     console.log(error,"handleDeleteError") 
    }
  }
  console.log(products)
  return (
   <>
   <section className="mt-8 ml-8 w-[80%] flex flex-col gap-6 bg-[#008080] py-5 px-5 rounded-xl">
    {
      products.map((el,index) => (
        <div key={index} className="flex items-center justify-between gap-8 border-2 border-black pl-5 py-5 text-[18px] rounded-xl text-black font-bold">
          <div className="flex gap-4">
            <div>
            Name : {el.name}
          </div>
          <div>
           Price : {el.price}
          </div>
          <div>
            Category : {el.category}
          </div>
          <div>
            Description : {el.description}
          </div>
          </div>
          <div className="pr-6 flex gap-2">
            <button onClick={() => handleDelete(el._id)} className="py-3 px-4 border-2  border-black rounded-xl cursor-pointer hover:bg-red-500 transition-all duration-500">Delete</button>
            <button onClick={() => {
              setUpdateId(el._id)
              setPopUp(true)
            }} className="py-3 px-4 border-2  border-black rounded-xl cursor-pointer hover:bg-blue-500 transition-all duration-500">Update</button>
          </div>
        </div>
      ))
    }
   </section>
   <section className="ml-8 mt-5">
    <button onClick={() => {
      setUpdateId("")
      setPopUp(true)
    }} className="py-4 px-5 border-2  border-black bg-[#008080] rounded-xl cursor-pointer hover:bg-green-500 transition-all duration-500">Add product</button>
   </section>
   <section>
    {
      popUp? <Create setPopUp={setPopUp} updateId={updateId} fetchProducts={fetchProducts} /> : null
    }
    {
      popUp ? <div onClick={() => setPopUp(false)} className="fixed w-full h-full top-0 bg-[#008080] opacity-35 cursor-pointer"></div>:null
    }
   </section>
   </>
  );
}
