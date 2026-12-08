import {
  Bell,
  Bookmark,
  ChevronRight,
  CircleUser,
  ClipboardCheck,
  DoorOpen,
  Flag,
  Laugh,
  Menu,
  Plus,
  Settings,
  Target,
  Mail,
  Search
} from 'lucide-react'

import { Link, NavLink } from 'react-router'
import { useState } from "react";
import NotificationItem from "../../components/Daugdaug/NotificationItem";

const initialNotifications = [
    {
        id: crypto.randomUUID(),
        type: "quest",
        title: "Your quest has been accepted",
        message: "A student accepted your posted quest",
        time: "10 minutes ago",
        read: "false"
    },
    {
    id: crypto.randomUUID(),
    type: "message",
    title: "You received a new message.",
    message: "Someone sent you a message about your accepted quest.",
    time: "1 hour ago",
    read: false,
  },
  {
    id: crypto.randomUUID(),
    type: "quest",
    title: "Quest deadline reminder",
    message: "Remember to complete your accepted quest before its deadline.",
    time: "Yesterday",
    read: true,
  },
  {
    id: crypto.randomUUID(),
    type: "message",
    title: "New conversation",
    message: "A student started a conversation with you.",
    time: "2 days ago",
    read: true,
  },
];

const filterOptions = [
    {id: "all", label: "All Notifications", icon: Target },
    { id: "quest", label: "Quest Updates", icon: Flag },
    { id: "message", label: "Messages", icon: Mail },
]

function Notifications(){
    const [notifications, setNotifications] = useState(initialNotifications);
    const [activeFilter, setActiveFilter] = useState("all");
    const [notice, setNotice] = useState("");

    const visibleNotifications = notifications.filter((notification) => {
        if(activeFilter === "all"){
            return true;
        }
        return notification.type === activeFilter;
    })

    function handleMarkAllRead(){
        setNotifications(
            notifications.map((notification) => ({
                ...notification,
                read:true,
            }))
        );
        setNotice("All notifications have been marked as read.");
    }

    return (
        <>
            <div className="mx-auto max-w-7xl px-2 py-3">
                <div className="mb-7">
                    <div className="mb-4 flex items center gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#819078] text-xl text-[#1E3B2F]">
                            <Search size={15}/>
                        </span>
                        <input></input>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Notifications;