"use client"

import Image from "next/image"
import { useState } from "react"
import {
  Mail,
  Lock,
  Eye,
  EyeClosed,
  CircleUserRound,
  BadgeHelp,
} from "lucide-react"
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu"

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="min-h-screen flex items-center justify-center bg-white relative overflow-hidden">
      {/* Logo + Login Box */}
      <div className="w-[470px] p-6 text-center">
        <Image
          src="/Caveman Shield.png"
          alt="Caveman Logo"
          width={78}
          height={89}
          className="mx-auto"
        />
        <h1 className="text-2xl font-sans-semibold mt-4">Welcome Back!</h1>
        <p className="font-sans text-gray-500 mb-6">
          Enter your email below to login
        </p>

        {/* Login Form */}
        <form className="space-y-4 w-[411px] ">
          {/* Email */}
          <div className="text-left">
            <label className="text-sm font-sans-medium text-gray-600">
              Email
            </label>
            <div className="relative mt-1">
              <Mail className="absolute left-3 top-3 h-[24px] w-[24px] text-gray-400" />
              <input
                type="email"
                className="w-[411px] h-[48px] pl-9 pr-3 border border-gray-300 rounded-xl text-sm 
                          focus:border-2 focus:border-black focus:outline-none"
              />
            </div>
          </div>

          {/* Password */}
          <div className="text-left">
            <div className="flex justify-between text-sm">
              <label className="font-sans-medium text-gray-600">
                Password
              </label>
              <span className="cursor-pointer text-black">
                Forgot your password?
              </span>
            </div>
            <div className="relative mt-1">
              <Lock className="absolute left-3 top-3 h-[24px] w-[24px] text-gray-400" />
              
                <input
                  type={showPassword ? "text" : "password"}
                  className="w-[411px] h-[48px] pl-9 pr-9 border border-gray-300 rounded-xl text-sm 
                            focus:border-2 focus:border-black focus:outline-none"
                />
              {showPassword ? (
                <EyeClosed
                  className="absolute right-3 top-3 h-[24px] w-[24px] text-gray-400 cursor-pointer"
                  onClick={() => setShowPassword(false)}
                />
              ) : (
                <Eye
                  className="absolute right-3 top-3 h-[24px] w-[24px] text-gray-400 cursor-pointer"
                  onClick={() => setShowPassword(true)}
                />
              )}
            </div>
          </div>

          <button
            type="submit"
            className="w-[411px] h-[48px] font-sans bg-black text-white py-2 rounded-xl "
          >
            Continue
          </button>
        </form>

        {/* Support */}
        <div className="flex items-center justify-center mt-6 text-sm font-sans text-black cursor-pointer">
          <BadgeHelp className="h-4 w-4 mr-2" />
          Contact Support
        </div>
      </div>

      {/* Admin Dropdown Menu */}
      <div className="absolute top-5 right-7">
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger className="flex items-center gap-2 border rounded-xl px-4 py-3">
                <CircleUserRound className="h-4 w-4" />
                Admin
              </NavigationMenuTrigger>
              <NavigationMenuContent className="mt-0">
                <ul className="flex flex-col bg-white border-transparent border-radius-10 px-0.5 w-28">
                  <li>
                    <NavigationMenuLink className="flex-row items-center gap-2 px-3 py-2 text-12px hover:bg-gray-100 rounded-r-md">
                      <CircleUserRound className="h-4 w-4" /> Retailer
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink className="flex-row items-center gap-2 px-3 py-2 text-sm hover:bg-gray-100 rounded-lg">
                      <CircleUserRound className="h-4 w-4" /> Custom
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </div>
  )
}
