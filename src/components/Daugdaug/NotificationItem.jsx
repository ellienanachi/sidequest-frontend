function NotificationItem({notification}){
    return (
        <>
            <article
                className={`flex gap-4 rounded-2xl border border-[#ADB49C] p-5 ${
                    notification.read ? "bg-[#FCFAF5]" : "bg-[#E9EDDF]"
                }`}
            >
            
            <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-serif text-lg font-bold text-[#1E3B2F]">
                        {notification.title}
                    </h3>
                    {!notification.read && (
                        <span className="rounded-full bg-[#1E3B2F] px-3 py-1 text-xs font-semibold text-white">
                            New
                        </span>
                    )}
                </div>

                <p className="mt-2 text-sm leading-6 text-[#718066]">
                    {notification.message}
                </p>
                <p className="mt-3 text-xs font-semibold text-[#89947B]">
                    {notification.time}
                </p>
            </div>
            </article>
        </>
    )   
}

export default NotificationItem;