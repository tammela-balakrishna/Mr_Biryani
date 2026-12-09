import { useCallback, useEffect, useRef, useState } from 'react'
import { Maximize2, X } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { getCart } from '../utils/cart'
import { useChatbot } from '../hooks/useChatbot'
import ChatbotLauncher from './chatbot/ChatbotLauncher'
import ChatWindow from './chatbot/ChatWindow'
import './chatbot/chatbot.css'

function cartHasItems() {
  return getCart().some((item) => item.quantity > 0)
}

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [isClosing, setIsClosing] = useState(false)
  const [hasCartItems, setHasCartItems] = useState(cartHasItems)
  const widgetRef = useRef(null)
  const launcherRef = useRef(null)
  const restoreRef = useRef(null)
  const inputRef = useRef(null)
  const closeTimer = useRef(null)
  const previousOpen = useRef(false)
  const location = useLocation()
  const {
    conversationId,
    messages,
    isSending,
    sendMessage,
    retryMessage,
    setFeedback,
    restartConversation,
  } = useChatbot()

  const closeChat = useCallback(() => {
    window.clearTimeout(closeTimer.current)
    setIsClosing(true)
    closeTimer.current = window.setTimeout(() => {
      setIsOpen(false)
      setIsMinimized(false)
      setIsClosing(false)
    }, 160)
  }, [])

  useEffect(() => () => window.clearTimeout(closeTimer.current), [])

  useEffect(() => {
    const updateCartState = () => setHasCartItems(cartHasItems())
    window.addEventListener('cart-updated', updateCartState)
    window.addEventListener('storage', updateCartState)
    return () => {
      window.removeEventListener('cart-updated', updateCartState)
      window.removeEventListener('storage', updateCartState)
    }
  }, [])

  useEffect(() => {
    if (!isOpen || isMinimized) return undefined

    const viewport = window.visualViewport
    if (!viewport) return undefined
    const widget = widgetRef.current

    const updateViewport = () => {
      widget?.style.setProperty('--chatbot-visual-height', `${viewport.height}px`)
      widget?.style.setProperty('--chatbot-visual-top', `${viewport.offsetTop}px`)
    }

    updateViewport()
    viewport.addEventListener('resize', updateViewport)
    viewport.addEventListener('scroll', updateViewport)
    return () => {
      viewport.removeEventListener('resize', updateViewport)
      viewport.removeEventListener('scroll', updateViewport)
      widget?.style.removeProperty('--chatbot-visual-height')
      widget?.style.removeProperty('--chatbot-visual-top')
    }
  }, [isOpen, isMinimized])

  useEffect(() => {
    if (!isOpen || isMinimized || isClosing) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeChat()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [closeChat, isClosing, isMinimized, isOpen])

  useEffect(() => {
    if (isOpen && isMinimized) {
      restoreRef.current?.focus()
    } else if (isOpen && !isClosing) {
      inputRef.current?.focus({ preventScroll: true })
    } else if (!isOpen && previousOpen.current) {
      launcherRef.current?.focus()
    }
    previousOpen.current = isOpen
  }, [isClosing, isMinimized, isOpen])

  const hasFloatingCart =
    hasCartItems && ['/', '/menu'].includes(location.pathname)
  const widgetClassName = `chatbot-widget${hasFloatingCart ? ' chatbot-widget--cart-offset' : ''}`

  return (
    <div
      id="mr-biryani-chat-shell"
      ref={widgetRef}
      className={widgetClassName}
    >
      {isOpen && !isMinimized && (
        <ChatWindow
          conversationId={conversationId}
          messages={messages}
          isSending={isSending}
          isClosing={isClosing}
          inputRef={inputRef}
          onMinimize={() => setIsMinimized(true)}
          onClose={closeChat}
          onRestart={restartConversation}
          onSend={sendMessage}
          onRetry={retryMessage}
          onFeedback={setFeedback}
        />
      )}

      {isOpen && isMinimized ? (
        <div className="chatbot-minimized">
          <span className="chatbot-minimized-title">Mr. Biryani AI</span>
          <button
            ref={restoreRef}
            type="button"
            onClick={() => setIsMinimized(false)}
            aria-label="Restore chat"
            title="Restore chat"
            className="chatbot-minimized-button"
          >
            <Maximize2 aria-hidden="true" size={17} />
          </button>
          <button
            type="button"
            onClick={closeChat}
            aria-label="Close chat"
            title="Close chat"
            className="chatbot-minimized-button"
          >
            <X aria-hidden="true" size={18} />
          </button>
        </div>
      ) : (
        !isOpen && (
          <ChatbotLauncher
            buttonRef={launcherRef}
            onClick={() => {
              setIsClosing(false)
              setIsOpen(true)
            }}
          />
        )
      )}
    </div>
  )
}
