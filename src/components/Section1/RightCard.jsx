import RightCardContent from './RightCardContent'

const RightCard = (props) => {
  {console.log(props)}
  return (
    <div className='h-full w-1/3 rounded-4xl overflow-hidden relative shrink-0'>
        <img className="w-full h-full object-cover rounded-4xl" src={props.img} alt="working professionals" />
        <RightCardContent id={props.id} text={props.text} tag={props.tag} />
    </div>
  )
}

export default RightCard