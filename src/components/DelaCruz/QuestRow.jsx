import { MapPin, Clock, Banknote } from 'lucide-react'

export default function QuestRow({title, desc, location, due, reward}){
    return(
        <article className = "row">
            <div className = "thumb"/>
            <div>
                <h4>{title}</h4>
                <p className = "desc">{desc}</p>
                <p className = "meta">
                    <span><MapPin size = {12}/>{location}</span>
                    <span><Clock size = {12}/>{due}</span>
                    <span><Banknote size = {12}/>{reward}</span>
                </p>
            </div>
        </article>
    )
}