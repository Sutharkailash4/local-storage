import React, { useState } from 'react';
import Card from './card';
import { toast } from "react-toastify";

const App = () => {

  let localData = JSON.parse(localStorage.getItem("user-data")) || []

  const [data, setData] = useState(localData);

  const [name, setName] = useState("");
  const [img, setImg] = useState("");
  const [roll, setRoll] = useState("");
  const [description, setDescription] = useState("");

  const remove_card = (idx) => {
    // let copy = [...data];
    // copy.splice(idx,1);
    // setData(copy);
    // localStorage.setItem("user-data",JSON.stringify(copy));

    setData((oldData) => {
      const newdata = oldData.filter((elem,index)=>{
        return index !== idx;
      })
      localStorage.setItem("user-data",JSON.stringify(newdata));
      return newdata;
    })

    toast.success("Card Deleted Successfully");
  }

  const formSubmit = (e) => {
    e.preventDefault();
    if (name.trim() === "" || img.trim() === "" || roll.trim() === "" || description.trim() === "") {
      toast.error("Please Fill All Fileds");
    } else {
      let oldData = [...data];
      oldData.push({ name, img, roll, description });
      setData(oldData);
      localStorage.setItem("user-data", JSON.stringify(oldData));
      setName("");
      setImg("");
      setRoll("");
      setDescription("");
      toast.success("Card Created Successfully");
    }
  }
  return (
    <div className='main_box'>
      <form onSubmit={(e) => {
        formSubmit(e);
      }}>
        <input type="text" placeholder='Enter Your Name' value={name} onChange={(text) => {
          setName(text.target.value);
        }} />
        <input type="text" placeholder='Enter Image URL' value={img} onChange={(text) => {
          setImg(text.target.value);
        }} />
        <input type="text" placeholder='Enter Your Roll' value={roll} onChange={(text) => {
          setRoll(text.target.value);
        }} />
        <input type="text" placeholder='Enter Your Description' value={description} onChange={(text) => {
          setDescription(text.target.value);
        }} />
        <button>Create Card</button>
      </form>
      <div className="main_card_box">
        {data.map((element, index) => {
          return (
            <Card allData={element} index={index} func={remove_card} />
          )
        })}
      </div>
    </div>
  )
}

export default App;