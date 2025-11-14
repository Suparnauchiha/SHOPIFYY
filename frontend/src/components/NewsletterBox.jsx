import React from 'react'

const NewsletterBox = () => {

    const onSubmitHandler=(event)=>{
        // prevent page load on default
        event.preventDefault();
    }
  return (
    <div className='text-center'>
        <p className='text-2xl font-medium text-gray-800'>Subscribe now & get 20% off</p>
        <p className='text-gray-400 mt-3'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eius reiciendis harum asperiores adipisci in. Incidunt, unde amet. Corrupti eius cupiditate id? Nam rem distinctio reprehenderit molestiae non nobis corporis labore.</p>
        <form onSubmit={onSubmitHandler} className='w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border pl-3'>
            <input className='w-full sm:flex-1 outline-none' type="email" placeholder='Enter your email' required />
            <button className='bg-black text-white text-xs px-10 py-4'>
                SUBSCRIBE
            </button>
        </form>
    </div>
  )
}

export default NewsletterBox