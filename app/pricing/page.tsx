"use client"

import React from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

/**
 * Represents a pricing package option for Crown Studio AI.
 *
 * @property _name - The name of the package.
 * @property _image - Path to the package image.
 * @property _imageAlt - Alt text for the package image.
 * @property _imageSize - Display size for the package image.
 * @property _titleClass - CSS class for the package title styling.
 * @property _desc - Description of the package features.
 * @property _price - Price label for the package.
 * @property _priceClass - CSS class for the price styling.
 * @property _bgClass - CSS class for the background styling.
 * @property _borderClass - CSS class for the border styling.
 * @property _button - React node for the package's main action button.
 * @property _form - Whether the package uses a form for checkout.
 * @property _formHiddenInput - Optional hidden input for form submission.
 * @property _shadowClass - CSS class for the card shadow styling.
 */
interface Package {
    _name: string
    _image: string
    _imageAlt: string
    _imageSize: number
    _titleClass: string
    _desc: string
    _price: string
    _priceClass: string
    _bgClass: string
    _borderClass: string
    _button: React.ReactNode
    _form?: boolean
    _formHiddenInput?: React.ReactNode
    _shadowClass: string
}

/**
 * Array of pricing package configurations for display on the pricing page.
 * Each object defines the visual and functional properties for a package tier.
 */
const packages: Package[] = [
    {
        _name: "Free",
        _image: "/pricing-free.png",
        _imageAlt: "Free",
        _imageSize: 120,
        _titleClass: "text-yellow-700",
        _desc: "20 credits • Basic features • Community support",
        _price: "$0",
        _priceClass: "text-yellow-700",
        _bgClass: "bg-gradient-to-br from-[#fffbe6] to-[#f5e9b8]",
        _borderClass: "border-yellow-200",
        _button: (
            <Button asChild className="w-full bg-gradient-to-r from-yellow-400 to-yellow-300 text-yellow-900 font-bold py-3 mt-auto shadow-md">
                <Link href="/auth/signup">Get Started</Link>
            </Button>
        ),
        _shadowClass: "shadow-lg",
    },
    {
        _name: "Pro",
        _image: "/pricing-pro.png",
        _imageAlt: "Pro",
        _imageSize: 140,
        _titleClass: "text-indigo-800",
        _desc: "Unlimited credits • All features • Priority support",
        _price: "$19/mo",
        _priceClass: "text-indigo-800",
        _bgClass: "bg-gradient-to-br from-[#e0e7ff] to-[#a5b4fc]",
        _borderClass: "border-indigo-300",
        _button: (
            <Button type="submit" className="w-full bg-gradient-to-r from-indigo-500 to-blue-400 text-white font-bold py-3 mt-auto shadow-md">
                Subscribe
            </Button>
        ),
        _form: true,
        _shadowClass: "shadow-xl",
    },
    {
        _name: "Elite",
        _image: "/pricing-elite.png",
        _imageAlt: "Elite",
        _imageSize: 180,
        _titleClass: "text-yellow-800",
        _desc: "Elite badge • 1,000,000 credits/year • All features • VIP support • Early access",
        _price: "$100/year",
        _priceClass: "text-yellow-800",
        _bgClass: "bg-gradient-to-br from-[#fff1e6] to-[#ffd700]",
        _borderClass: "border-yellow-400",
        _button: (
            <Button type="submit" className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-yellow-900 font-bold py-3 mt-auto shadow-lg">
                Become Elite
            </Button>
        ),
        _form: true,
        _formHiddenInput: <input type="hidden" name="package" value="elite" />,
        _shadowClass: "shadow-2xl",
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
                            key={pkg._name}
                            className={`flex-1 ${pkg._bgClass} border-2 ${pkg._borderClass} rounded-2xl p-8 flex flex-col items-center ${pkg._shadowClass}`}
                        >
                            <Image src={pkg._image} alt={pkg._imageAlt} width={pkg._imageSize} height={pkg._imageSize} className="mb-4 rounded-xl" />
                            <p
                                className={`mb-4 text-center text-base md:text-lg${pkg._titleClass.includes('indigo') ? ' pricing-indigo-desc' : ''}`}
                            >
                                {pkg._desc}
                            </p>
                            <span className={`text-4xl font-extrabold mb-4 ${pkg._priceClass}`}>{pkg._price}</span>
                            {pkg._form ? (
                                <form action="/api/checkout" method="POST" className="w-full">
                                    {pkg._formHiddenInput}
                                    {pkg._button}
                                </form>
                            ) : (
                                pkg._button
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default PricingPage
