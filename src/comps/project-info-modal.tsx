import { FC, useEffect } from 'react'
import {
  X,
  Video,
  Monitor,
  MessageSquare,
  PenTool,
  Sparkles,
  Layers,
  Cpu,
  Smartphone,
  Info,
} from 'lucide-react'

interface ProjectInfoModalProps {
  isOpen: boolean
  onClose: () => void
}

export const ProjectInfoModal: FC<ProjectInfoModalProps> = ({
  isOpen,
  onClose,
}) => {
  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  if (!isOpen) return null

  const features = [
    {
      icon: Video,
      title: 'Real-time Video & Audio',
      desc: 'High-quality peer-to-peer communication powered by WebRTC.',
      color: 'from-blue-500/20 to-cyan-500/20 text-blue-600 dark:text-blue-400',
    },
    {
      icon: Monitor,
      title: 'Screen Sharing',
      desc: 'Instantly share your screen with other participants in the room.',
      color:
        'from-purple-500/20 to-pink-500/20 text-purple-600 dark:text-purple-400',
    },
    {
      icon: MessageSquare,
      title: 'Instant Chat',
      desc: 'Built-in text chat for interactive communication and file sharing.',
      color:
        'from-green-500/20 to-emerald-500/20 text-green-600 dark:text-green-400',
    },
    {
      icon: PenTool,
      title: 'Collaborative Whiteboard',
      desc: 'Draw, sketch, and brainstorm ideas in real-time with Excalidraw.',
      color:
        'from-orange-500/20 to-amber-500/20 text-orange-600 dark:text-orange-400',
    },
    {
      icon: Sparkles,
      title: 'Modern UI & UX',
      desc: 'Sleek, fluid design inspired by Fluent UI and Tailwind CSS.',
      color:
        'from-yellow-500/20 to-orange-500/20 text-yellow-600 dark:text-yellow-400',
    },
    {
      icon: Smartphone,
      title: 'Fully Responsive',
      desc: 'Works flawlessly across desktops, tablets, and smartphones.',
      color: 'from-teal-500/20 to-cyan-500/20 text-teal-600 dark:text-teal-400',
    },
  ]

  const frontendTech = [
    'React (TypeScript)',
    'Craco',
    'Tailwind CSS',
    'Fluent UI',
    'Zustand',
    'Simple Peer',
    'Socket.io Client',
    'Excalidraw Libraries',
  ]

  const backendTech = ['Node.js', 'Socket.io Signalling', 'TypeScript']

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div
        className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-3xl bg-white/90 dark:bg-zinc-900/90 border border-zinc-200/50 dark:border-zinc-800/50 shadow-2xl backdrop-blur-xl transition-all duration-300 animate-in fade-in zoom-in-95"
        style={{
          boxShadow:
            '0 25px 50px -12px rgba(0, 0, 0, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
        }}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white/40 dark:bg-zinc-900/40 backdrop-blur-md border-b border-zinc-200/30 dark:border-zinc-800/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-md">
              D
            </div>
            <div>
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                About DrawCall
                <span className="text-[10px] font-semibold tracking-wide uppercase px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                  v2.0.0
                </span>
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Project specifications & features
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-8">
          {/* Introduction */}
          <div className="space-y-3 p-5 rounded-2xl bg-zinc-50/50 dark:bg-zinc-800/20 border border-zinc-100 dark:border-zinc-800/40">
            <h3 className="text-sm font-semibold tracking-wider text-zinc-400 dark:text-zinc-500 uppercase flex items-center gap-2">
              <Info className="w-4 h-4 text-blue-500" />
              Overview
            </h3>
            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed text-sm">
              DrawCall is a modern, real-time video conferencing application
              built with React, WebRTC, and Socket.io. It allows users to create
              and join secure rooms for video calls, screen sharing, real-time
              chat, and collaborative whiteboarding.
            </p>
          </div>

          {/* Features Grid */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold tracking-wider text-zinc-400 dark:text-zinc-500 uppercase flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-500" />
              Key Features
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {features.map((feat, index) => {
                const Icon = feat.icon
                return (
                  <div
                    key={index}
                    className="group flex gap-4 p-4 rounded-2xl bg-white/40 dark:bg-zinc-800/10 hover:bg-white/80 dark:hover:bg-zinc-800/20 border border-zinc-200/20 dark:border-zinc-800/20 hover:border-zinc-200 dark:hover:border-zinc-800/50 shadow-sm hover:shadow transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <div
                      className={`flex-shrink-0 w-11 h-11 rounded-xl bg-gradient-to-br ${feat.color} flex items-center justify-center transition-transform group-hover:scale-105`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-zinc-900 dark:text-zinc-100 text-sm group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {feat.title}
                      </h4>
                      <p className="text-zinc-500 dark:text-zinc-400 text-xs mt-1 leading-relaxed">
                        {feat.desc}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Tech Stack */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold tracking-wider text-zinc-400 dark:text-zinc-500 uppercase flex items-center gap-2">
              <Layers className="w-4 h-4 text-pink-500" />
              Tech Stack
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Frontend Card */}
              <div className="p-5 rounded-2xl bg-white/40 dark:bg-zinc-800/10 border border-zinc-200/20 dark:border-zinc-800/20 space-y-4">
                <h4 className="font-bold text-zinc-850 dark:text-zinc-200 text-sm flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-blue-500" />
                  Frontend Client
                </h4>
                <div className="flex flex-wrap gap-2">
                  {frontendTech.map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-3 py-1 rounded-full bg-blue-500/10 dark:bg-blue-500/5 text-blue-600 dark:text-blue-300 border border-blue-500/25 dark:border-blue-500/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Backend Card */}
              <div className="p-5 rounded-2xl bg-white/40 dark:bg-zinc-800/10 border border-zinc-200/20 dark:border-zinc-800/20 space-y-4">
                <h4 className="font-bold text-zinc-850 dark:text-zinc-200 text-sm flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-pink-500" />
                  Backend Server
                </h4>
                <div className="flex flex-wrap gap-2">
                  {backendTech.map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-3 py-1 rounded-full bg-pink-500/10 dark:bg-pink-500/5 text-pink-600 dark:text-pink-300 border border-pink-500/25 dark:border-pink-500/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-zinc-50/50 dark:bg-zinc-800/10 border-t border-zinc-200/30 dark:border-zinc-800/30 text-center text-xs text-zinc-400 dark:text-zinc-500">
          DrawCall is open source. Created with ❤️ by the DrawCall team.
        </div>
      </div>
    </div>
  )
}
