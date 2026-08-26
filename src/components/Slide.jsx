import React, { useEffect, useState } from 'react'

const slides=[
        {image:"https://i.pinimg.com/736x/d6/20/cf/d620cf73dfc1456a52a9d55578e3da4c.jpg"},
        {image:"https://i.pinimg.com/1200x/50/50/7c/50507c06a4c2dba4049b734e2aed4435.jpg"},
        {image:"https://i.pinimg.com/736x/e3/d6/57/e3d657eb0e50d9d31a7e1a814be04e52.jpg"},
        {image:"https://i.pinimg.com/736x/3f/83/f8/3f83f82ca6742c3e90fcca08f295cc8a.jpg"},
    ];

function Slide() {

    const [current,setCurrent]=useState(0)


    useEffect(()=>{
        const time=setInterval(()=>{
            setCurrent((pre)=>{
                if(pre===slides.length-1){
                    return 0;
                }
                return pre+1;
            })
        },3000);

        return ()=>clearInterval(time)
    })

  return (
    <div className='rounded-xl mb-10 '>
      <img className='w-full' src={slides[current].image} alt="" />
    </div>
  )
}

export default Slide
