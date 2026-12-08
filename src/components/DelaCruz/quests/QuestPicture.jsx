import questPicture from '../../../assets/DelaCruz/quest-picture.png'

export default function QuestPicture({ className = '' }) {
  return <img src={questPicture} alt="" className={'rounded-[17px] object-cover ' + className} />
}