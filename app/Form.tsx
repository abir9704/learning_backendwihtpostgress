"use client";
import React from 'react';

const Form = () => {
    const handlesubmit = (e) =>{

        e.preventDefault();
        console.log("it's woring");

        const pname = e.target.rondon.value;
        const points= e.target.addpoint.value;

        const datas={
            name:pname,
            points:points,
        }

        fetch("http://localhost:5000/playerpoint",{
            method:"POST",
            headers:{
                "Content-Type": "application/json"
            },
            body:JSON.stringify(datas),
        })

       
        console.log(pname,points);

    }
    return (
        <div className='flex justify-center items-center min-h-screen'>

            <form onSubmit={handlesubmit}>
                <div className='flex justify-center'>

                     <label>Player Name</label>

                </div>
               
                <input type='text' name='rondon' className='w-[600px] h-[30px] bg-amber-400 rounded-xl border-2 border-black'></input>

                   <div className='flex justify-center'>

                     <label>Add Score</label>

                </div>


                 <input type='number' name='addpoint' className='border-2 border-black block mx-auto'/>


                 <input type='submit' className='px-6 py-3 bg-gradient-to-r from-[#FFB005] to-[#403004] text-white block mx-auto mt-3 rounded-2xl' />



            </form>
            
        </div>
    );
};

export default Form;