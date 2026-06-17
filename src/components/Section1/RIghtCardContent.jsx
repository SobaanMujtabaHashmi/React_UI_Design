const RightCardContent = (props) => {
  return (
    <div className='absolute top-0 left-0 w-full h-full rounded-4xl flex flex-col justify-between p-6'>
            <h2 className='bg-white rounded-full w-10 h-10 flex justify-center items-center font-medium'>{props.id}</h2>
            <div className='flex flex-col gap-4'>
                <p className='text-white text-2xl leading-tight mb-5'>{props.text}</p>
                <div className="flex gap-4 justify-between">
                    <button className='bg-blue-600 text-white px-6 py-2 rounded-full font-semibold'>{props.tag}</button>
                    <button className='bg-blue-600 text-white px-3 py-2 rounded-full font-semibold'><i className="ri-arrow-right-line"></i></button>
                </div>
            </div>
        </div>
  )
}

export default RightCardContent