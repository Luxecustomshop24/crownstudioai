"use client"

import React from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import styles from "./page.module.css"

interface Package {
    name: string
    image: string
    imageAlt: string
    imageSize: number
    titleClass: string
    desc: string
    price: string
    priceClass: string
    bgClass: string
    borderClass: string
    button: React.ReactNode
    form?: boolean
    formHiddenInput?: React.ReactNode
    shadowClass: string
}

const packages: Package[] = [
    {
        name: "Free",
        image: "/pricing-free.png",
        imageAlt: "Free",
        imageSize: 120,
        titleClass: "text-yellow-700",
        desc: "20 credits • Basic features • Community support",
        price: "$0",
        priceClass: "text-yellow-700",
        bgClass: "bg-gradient-to-br from-[#fffbe6] to-[#f5e9b8]",
        borderClass: "border-yellow-200",
        button: (
            <Button asChild className="w-full bg-gradient-to-r from-yellow-400 to-yellow-300 text-yellow-900 font-bold py-3 mt-auto shadow-md">
                <Link href="/auth/signup">Get Started</Link>
            </Button>
        ),
        shadowClass: "shadow-lg",
    },
    {
        name: "Pro",
        image: "/pricing-pro.png",
        imageAlt: "Pro",
        imageSize: 140,
        titleClass: "text-indigo-800",
        desc: "Unlimited credits • All features • Priority support",
        price: "$19/mo",
        priceClass: "text-indigo-800",
        bgClass: "bg-gradient-to-br from-[#e0e7ff] to-[#a5b4fc]",
        borderClass: "border-indigo-300",
        button: (
            <Button type="submit" className="w-full bg-gradient-to-r from-indigo-500 to-blue-400 text-white font-bold py-3 mt-auto shadow-md">
                Subscribe
            </Button>
        ),
        form: true,
        shadowClass: "shadow-xl",
    },
    {
        name: "Elite",
        image: "/pricing-elite.png",
        imageAlt: "Elite",
        imageSize: 180,
        titleClass: "text-yellow-800",
        desc: "Elite badge • 1,000,000 credits/year • All features • VIP support • Early access",
        price: "$100/year",
        priceClass: "text-yellow-800",
        bgClass: "bg-gradient-to-br from-[#fff1e6] to-[#ffd700]",
        borderClass: "border-yellow-400",
        button: (
            <Button type="submit" className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-yellow-900 font-bold py-3 mt-auto shadow-lg">
                Become Elite
            </Button>
        ),
        form: true,
        formHiddenInput: <input type="hidden" name="package" value="elite" />,
        shadowClass: "shadow-2xl",
    },
]

const PricingPage: React.FC = () => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#1a1333] via-[#2d2250] to-[#1a1333] p-4">
            <div className="w-full max-w-5xl bg-black/50 backdrop-blur-2xl border border-yellow-500/40 rounded-3xl p-10 shadow-2xl">
                <h1 className="text-5xl font-extrabold text-yellow-300 mb-2 text-center tracking-tight drop-shadow-lg">Crown Studio AI Packages</h1>
                <p className="text-gray-200 text-xl mb-12 text-center">Choose your kingdom. Each tier unlocks more power, style, and creative freedom.</p>
                <div className="flex flex-col md:flex-row gap-10 justify-center items-stretch">
                    {packages.map((pkg) => (
                        <div
                            key={pkg.name}
                            className={`flex-1 ${pkg.bgClass} border-2 ${pkg.borderClass} rounded-2xl p-8 flex flex-col items-center ${pkg.shadowClass}`}
                        >
                            <Image src={pkg.image} alt={pkg.imageAlt} width={pkg.imageSize} height={pkg.imageSize} className="mb-4 rounded-xl" />
                            <p
                                className={`mb-4 text-center text-base md:text-lg${pkg.titleClass.includes('indigo') ? ' pricing-indigo-desc' : ''}`}
                            >
                                {pkg.desc}
                            </p>
                            <p className="mb-4 text-center text-base md:text-lg" style={{ color: pkg.titleClass.includes('indigo') ? '#3730a3' : undefined }}>{pkg.desc}</p>
                            <span className={`text-4xl font-extrabold mb-4 ${pkg.priceClass}`}>{pkg.price}</span>
                            {pkg.form ? (
                                <form action="/api/checkout" method="POST" className="w-full">
                                    {pkg.formHiddenInput}
                                    {pkg.button}
                                </form>
                            ) : (
                                pkg.button
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default PricingPage
