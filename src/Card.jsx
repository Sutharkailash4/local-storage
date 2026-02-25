import React from "react";

const Card = (props) => {
    const { allData, index, func } = props;

    return (
        <div className="card_box">
            <div className="img_box">
                <img src={allData.img} alt="image not found" />
            </div>
            <h2>{allData.name}</h2>
            <h1>{allData.roll}</h1>
            <p>{allData.description}</p>
            <button onClick={()=>{
                func(index);
            }} id="remove">Remove</button>
        </div>
    )
}

export default Card;