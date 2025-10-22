import React from 'react'
import { Trash2, Sun, User, ArrowSquareOut, SignOut } from 'lucide-react'

const Sidebar: React.FC = () => {
  return (
    <div className="w-72 bg-gradient-to-b from-primary-100 to-primary-100 border-r border-secondary-200 flex flex-col justify-between h-full">
      <div className="p-5">
        <div className="space-y-4">
          <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/50 transition-colors cursor-pointer">
            <Trash2 className="w-6 h-6 text-primary-500" />
            <span className="text-sm font-inter text-primary-500">Clear conversations</span>
          </div>
          
          <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/50 transition-colors cursor-pointer">
            <Sun className="w-6 h-6 text-primary-500" />
            <span className="text-sm font-inter text-primary-500">Light mode</span>
          </div>
          
          <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/50 transition-colors cursor-pointer">
            <User className="w-6 h-6 text-primary-500" />
            <span className="text-sm font-inter text-primary-500">My account</span>
          </div>
          
          <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/50 transition-colors cursor-pointer">
            <ArrowSquareOut className="w-6 h-6 text-primary-500" />
            <span className="text-sm font-inter text-primary-500">Updates & FAQ</span>
          </div>
          
          <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/50 transition-colors cursor-pointer">
            <SignOut className="w-6 h-6 text-primary-500" />
            <span className="text-sm font-inter text-primary-500">Log out</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Sidebar
