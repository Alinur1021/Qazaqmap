import { useState } from "react"

function List(){
  const[name, setName] =  useState('')
  const[comment, setComment] =  useState('')
  const[rating, setRating] =  useState('')
  const[feed, setFeed] =  useState([])
    function Submit(){
      setFeed([...feed, {name: name, comment: comment, rating: rating}])
    }
    return(
        <div className="Groza">
           <div>
            <h1>Student feedback App</h1>
<div>
     <input type="text" placeholder="Атыныз" onChange={(e)=>setName(e.target.value)}/>
 <input type="text"  placeholder="Пыкырынызды жазыныз" onChange={(e)=> setComment(e.target.value)}/>
 <p>бага (1-5):</p>
 <select className="a" id="a" onChange={(e)=> setRating(e.target.value)}>
    <option value="1">1-жаман</option>
    <option value="2">2-нашар</option>
    <option value="3">3-орташа</option>
    <option value="4">4-жаксы</option>
    <option value="5">5-керемет</option>
 </select>
 <button className="bb" onClick={Submit}>Жыбыеру</button>
    <div>
        {feed.map((n)=>{
            return(
                <div>
                    <h1>name: {name}</h1>
                    <p>comment: {comment}</p>
                    <p>rating: {rating}/5</p>
                    </div>
            )
        })}
    </div>
</div>
           </div>




        </div>
    )
}

export default List