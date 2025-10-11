import React from 'react'

export default function Header() {
  return (
    <header className="border-b">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">My Wealth Master</h1>
        <div>
          {/* Wallet connection button will go here */}
        </div>
      </div>
    </header>
  )
}
