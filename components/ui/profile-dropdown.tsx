"use client"
import { useState } from "react"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Crown } from "lucide-react"

export function ProfileDropdown({ user }) {
    const [open, setOpen] = useState(false)
    return (
        <div className="relative">
            <button
                className="flex items-center gap-2 rounded-full border-2 border-yellow-400 bg-black/40 hover:bg-yellow-100/10 transition-all p-1 shadow-lg"
                onClick={() => setOpen((v) => !v)}
                aria-label="Open profile menu"
            >
                <Avatar>
                    <AvatarImage src={user?.avatar || "/placeholder-user.jpg"} alt={user?.name || "User"} />
                    <AvatarFallback>
                        <Crown className="w-6 h-6 text-yellow-400" />
                    </AvatarFallback>
                </Avatar>
                <span className="text-yellow-200 font-bold text-lg hidden md:block">{user?.name || "User"}</span>
                <span className="ml-2 px-2 py-1 rounded bg-yellow-400/20 text-yellow-300 text-xs font-semibold capitalize">{user?.plan || "guest"}</span>
            </button>
            {open && (
                <div className="absolute right-0 mt-2 w-56 bg-black/90 border border-yellow-400/20 rounded-xl shadow-2xl z-50 animate-fade-in-up">
                    <div className="p-4 flex flex-col items-center">
                        <Avatar>
                            <AvatarImage src={user?.avatar || "/placeholder-user.jpg"} alt={user?.name || "User"} />
                            <AvatarFallback>
                                <Crown className="w-8 h-8 text-yellow-400" />
                            </AvatarFallback>
                        </Avatar>
                        <div className="mt-2 text-yellow-200 font-bold text-lg">{user?.name || "User"}</div>
                        <div className="text-yellow-400 text-xs font-semibold capitalize">{user?.plan || "guest"}</div>
                    </div>
                    <div className="border-t border-yellow-400/10">
                        <button className="w-full text-left px-4 py-2 text-yellow-300 hover:bg-yellow-400/10 transition-all">Profile</button>
                        <button className="w-full text-left px-4 py-2 text-yellow-300 hover:bg-yellow-400/10 transition-all">Settings</button>
                        <button className="w-full text-left px-4 py-2 text-red-400 hover:bg-red-400/10 transition-all">Sign Out</button>
                    </div>
                </div>
            )}
        </div>
    )
}
