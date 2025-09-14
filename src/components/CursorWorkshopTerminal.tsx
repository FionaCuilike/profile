'use client'

import { useState, useRef, useEffect } from 'react'
import { parseCommand } from './terminal/CommandParser'
import { cn } from '@/utils/cn'

interface TerminalLine {
  id: string
  type: 'command' | 'output' | 'error' | 'prompt'
  content: string
  timestamp: Date
}

export default function PortfolioTerminal() {
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: '1',
      type: 'prompt',
      content: 'Welcome to Xiaoju Cui\'s Portfolio Terminal',
      timestamp: new Date()
    },
    {
      id: '2',
      type: 'prompt',
      content: 'Type "help" to see available commands',
      timestamp: new Date()
    }
  ])
  const [currentInput, setCurrentInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const terminalRef = useRef<HTMLDivElement>(null)

  const executeCommand = (command: string) => {
    if (!command.trim()) return

    // Add command to history
    const commandLine: TerminalLine = {
      id: Date.now().toString(),
      type: 'command',
      content: `xiaoju@portfolio:~$ ${command}`,
      timestamp: new Date()
    }

    setLines(prev => [...prev, commandLine])

    // Parse and execute command
    const response = parseCommand(command)
    
    // Add response lines
    const responseLines: TerminalLine[] = response.output.map((line, index) => ({
      id: `${Date.now()}-${index}`,
      type: response.success ? 'output' : 'error',
      content: line,
      timestamp: new Date()
    }))

    setLines(prev => [...prev, ...responseLines])
    setCurrentInput('')
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      executeCommand(currentInput)
    }
  }

  const handleCommandClick = (command: string) => {
    setCurrentInput(command)
    executeCommand(command)
  }

  const clearTerminal = () => {
    setLines([
      {
        id: '1',
        type: 'prompt',
        content: 'Terminal cleared',
        timestamp: new Date()
      }
    ])
  }

  // Auto-scroll to bottom
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }, [lines])

  // Focus input on mount
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }, [])

  const quickCommands = ['about', 'skills', 'experience', 'countries', 'contact']

  return (
    <div className="bg-gray-900 rounded-lg shadow-2xl overflow-hidden max-w-4xl mx-auto">
      {/* Terminal Header */}
      <div className="bg-gray-800 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="flex space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          </div>
          <div className="text-gray-300 text-sm font-mono ml-4">
            Portfolio Terminal
          </div>
        </div>
        <button
          onClick={clearTerminal}
          className="text-gray-400 hover:text-white text-sm"
        >
          Clear
        </button>
      </div>

      {/* Terminal Body */}
      <div 
        ref={terminalRef}
        className="p-4 font-mono text-green-400 bg-gray-900 min-h-[400px] max-h-[500px] overflow-y-auto terminal-scrollbar"
      >
        {lines.map((line) => (
          <div key={line.id} className={cn(
            'mb-1 whitespace-pre-wrap',
            {
              'text-green-400': line.type === 'command',
              'text-gray-300': line.type === 'output',
              'text-red-400': line.type === 'error',
              'text-blue-400': line.type === 'prompt'
            }
          )}>
            {line.content}
          </div>
        ))}
        
        {/* Input Line */}
        <div className="flex items-center mt-2">
          <span className="text-green-400">xiaoju@portfolio:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={currentInput}
            onChange={(e) => setCurrentInput(e.target.value)}
            onKeyPress={handleKeyPress}
            className="bg-transparent text-green-400 ml-2 outline-none flex-1"
            placeholder="Type a command..."
          />
          <div className="w-2 h-4 bg-green-400 ml-1 animate-pulse"></div>
        </div>
      </div>

      {/* Quick Commands */}
      <div className="p-4 bg-gray-800 border-t border-gray-700">
        <div className="text-gray-300 text-sm mb-2">Quick Commands:</div>
        <div className="flex flex-wrap gap-2">
          {quickCommands.map((command) => (
            <button
              key={command}
              onClick={() => handleCommandClick(command)}
              className="bg-gray-700 hover:bg-gray-600 text-gray-300 text-xs px-3 py-1 rounded transition-colors duration-200"
            >
              {command}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
