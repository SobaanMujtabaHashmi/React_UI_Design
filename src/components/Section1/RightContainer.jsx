import RightCard from './RightCard'

const RightContainer = (props) => {
  return (
    <div className='h-full w-2/3 p-6 flex flex-nowrap gap-6 overflow-x-auto rounded-4xl'>
      {
      props.cardscontent.map((elem) => (
        
        <RightCard id={elem.id} img={elem.img} text={elem.text} tag={elem.tag} />
      ))
      }
    </div>
  )
}

export default RightContainer