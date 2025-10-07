"use client"

import axios from "axios"
import { useEffect, useState } from "react"

export default function Create({setPopUp,updateId,fetchProducts}:any) {
    const [name,setName] = useState("")
    const [price,setPrice] = useState(0)
    const [description,setDescription] = useState("")
    const [category,setCategory] = useState("")

    async function findById(id:string) {
      try {
        let res = await axios.get(`http://localhost:3001/products/${id}`)
        setName(res.data.name)
        setPrice(res.data.price)
        setDescription(res.data.description)
        setCategory(res.data.category)
      } catch (error) {
        console.log(error,"findbyidError")
      }
    }

    useEffect(() => {
      if(updateId) findById(updateId)
    },[updateId])

    async function handleSubmit(e:any) {
        e.preventDefault()
        try {
            if(updateId){
              await axios.put(`http://localhost:3001/products/${updateId}`,{name,price,category,description})
              setPopUp(false)
              fetchProducts()
            }else{
            let res = await axios.post("http://localhost:3001/products",{name,price,category,description})
            if(res.status === 200){
                setPopUp(false)
            }
            }
        } catch (error) {
            console.log(error,"handleSubmitError")
        }
    }

  return (
    <div className="absolute z-50 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#008080] px-4 py-4 w-[50%] rounded-xl">
      <form onSubmit={handleSubmit} className="flex flex-col text-black gap-4">
        <div className="flex gap-3 items-center">
        <h2 className="w-[150px] text-[18px] font-bold">Name : </h2>
        <input onChange={(e) => setName(e.target.value)} className="border border-black outline-none w-[500px] font-bold h-[40px] rounded-xl pl-4" type="text" placeholder="name" value={name} />
        </div>
        <div className="flex gap-3 items-center">
             <h2 className="w-[150px] text-[18px] font-bold">Price : </h2>
            <input onChange={(e) => setPrice(Number(e.target.value))} className="border border-black outline-none w-[500px] font-bold h-[40px] rounded-xl pl-4" type="number" placeholder="Price" value={price}  />
        </div>

        <div className=" flex gap-3 items-center">
            <h2 className="w-[150px] text-[18px] font-bold">category : </h2>
            <input onChange={(e) => setCategory(e.target.value)} className="border border-black outline-none w-[500px] font-bold h-[40px] rounded-xl pl-4" type="text" placeholder="category" value={category} />
        </div>
        <div className=" flex gap-3 items-center">
            <h2 className="w-[150px] text-[18px] font-bold">description : </h2>
            <input onChange={(e) => setDescription(e.target.value)} className="border border-black outline-none w-[500px] font-bold h-[40px] rounded-xl pl-4" type="text" placeholder="description" value={description} />
        </div>
        <div>
            <button className="py-4 px-5 border-2  border-black rounded-xl cursor-pointer hover:bg-blue-500 transition-all duration-500">{updateId ? "Update":"Create"}</button>
        </div>
      </form>
    </div>
  )
}
