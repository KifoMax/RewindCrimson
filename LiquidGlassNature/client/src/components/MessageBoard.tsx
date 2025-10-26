import { useState, useEffect, useRef } from 'react';
import { Send, AlertCircle, User } from 'lucide-react';

interface Message {
  id: string;
  username: string;
  text: string;
  timestamp: number;
}

export function MessageBoard() {
  const [username, setUsername] = useState<string>('');
  const [tempUsername, setTempUsername] = useState<string>('');
  const [isSettingUsername, setIsSettingUsername] = useState<boolean>(true);
  const [messageText, setMessageText] = useState<string>('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [error, setError] = useState<string>('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const storedUsername = localStorage.getItem('liquid-nature-username');
    if (storedUsername) {
      setUsername(storedUsername);
      setIsSettingUsername(false);
    }

    const storedMessages = localStorage.getItem('liquid-nature-messages');
    if (storedMessages) {
      try {
        setMessages(JSON.parse(storedMessages));
      } catch (e) {
        console.error('Failed to parse messages', e);
      }
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const containsLink = (text: string): boolean => {
    // Check for URL schemes
    if (/https?:\/\//i.test(text)) return true;
    if (/ftp:\/\//i.test(text)) return true;
    
    // Check for www prefix
    if (/www\./i.test(text)) return true;
    
    // Check for any Discord variations
    const discordPatterns = [
      /discord\.gg/i,
      /discord\.com/i,
      /discordapp\.com/i,
      /discord\.me/i,
      /discord\./i,
    ];
    if (discordPatterns.some(pattern => pattern.test(text))) return true;
    
    // Check for domain-like patterns (word.tld)
    // This catches any pattern like example.com, site.xyz, link.br, etc.
    const domainPattern = /\b[a-zA-Z0-9-]+\.[a-zA-Z]{2,}\b/;
    if (domainPattern.test(text)) return true;
    
    // Try to parse as URL (catches edge cases)
    try {
      new URL(text);
      return true;
    } catch {
      // Not a valid URL
    }
    
    // Check for URL-like patterns with @ or // 
    if (/@[a-zA-Z0-9-]+\./i.test(text)) return true;
    if (/\/\/[a-zA-Z0-9]/i.test(text)) return true;
    
    return false;
  };

  const handleSetUsername = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!tempUsername.trim()) {
      setError('Por favor, digite um nome.');
      return;
    }

    if (tempUsername.length < 2) {
      setError('O nome deve ter pelo menos 2 caracteres.');
      return;
    }

    if (tempUsername.length > 20) {
      setError('O nome deve ter no máximo 20 caracteres.');
      return;
    }

    if (containsLink(tempUsername)) {
      setError('O nome não pode conter links.');
      return;
    }

    localStorage.setItem('liquid-nature-username', tempUsername.trim());
    setUsername(tempUsername.trim());
    setIsSettingUsername(false);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!messageText.trim()) {
      setError('Por favor, digite uma mensagem.');
      return;
    }

    if (containsLink(messageText)) {
      setError('Mensagens não podem conter links (incluindo Discord ou outros URLs).');
      return;
    }

    if (messageText.length > 500) {
      setError('A mensagem deve ter no máximo 500 caracteres.');
      return;
    }

    const newMessage: Message = {
      id: Date.now().toString() + Math.random(),
      username: username,
      text: messageText.trim(),
      timestamp: Date.now(),
    };

    const updatedMessages = [...messages, newMessage];
    setMessages(updatedMessages);
    localStorage.setItem('liquid-nature-messages', JSON.stringify(updatedMessages));
    setMessageText('');
  };

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  };

  if (isSettingUsername) {
    return (
      <div className="glass-container p-8 max-w-md mx-auto" data-testid="container-username-setup">
        <div className="flex items-center gap-3 mb-6">
          <User className="w-8 h-8 text-black" />
          <h3 className="text-2xl font-semibold text-black">Escolha seu Nome</h3>
        </div>
        <p className="text-black/90 mb-6 leading-relaxed">
          Escolha um nome para participar do quadro de mensagens. Você só pode escolher uma vez!
        </p>

        <form onSubmit={handleSetUsername} className="space-y-4">
          <div>
            <input
              type="text"
              value={tempUsername}
              onChange={(e) => setTempUsername(e.target.value)}
              placeholder="Digite seu nome..."
              className="w-full px-4 py-3 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-black placeholder-black/50 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all"
              maxLength={20}
              data-testid="input-username"
            />
            <p className="text-xs text-black/60 mt-2">2-20 caracteres, sem links</p>
          </div>

          {error && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/30" data-testid="error-message">
              <AlertCircle className="w-5 h-5 text-red-700" />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          <button
            type="submit"
            className="glass-button w-full"
            data-testid="button-set-username"
          >
            <User className="w-5 h-5" />
            Confirmar Nome
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="glass-container p-8" data-testid="container-message-board">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Send className="w-8 h-8 text-black" />
          <h3 className="text-2xl font-semibold text-black">Quadro de Mensagens</h3>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 border border-white/20">
          <User className="w-4 h-4 text-black" />
          <span className="text-sm font-medium text-black" data-testid="text-current-username">{username}</span>
        </div>
      </div>

      <p className="text-black/80 mb-6 text-sm">
        Compartilhe suas mensagens com a comunidade. Lembre-se: não é permitido postar links!
      </p>

      {/* Messages Area */}
      <div className="mb-6 h-80 overflow-y-auto rounded-lg bg-white/5 border border-white/10 p-4 space-y-3" data-testid="container-messages">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-black/50 text-sm">Nenhuma mensagem ainda. Seja o primeiro a escrever!</p>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className="p-3 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 hover:bg-white/15 transition-all"
              data-testid={`message-${msg.id}`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                    <User className="w-4 h-4 text-black" />
                  </div>
                  <span className="font-medium text-black text-sm">{msg.username}</span>
                </div>
                <span className="text-xs text-black/60">{formatTime(msg.timestamp)}</span>
              </div>
              <p className="text-black/90 leading-relaxed">{msg.text}</p>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <form onSubmit={handleSendMessage} className="space-y-4">
        <div>
          <textarea
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            placeholder="Digite sua mensagem..."
            className="w-full px-4 py-3 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-black placeholder-black/50 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all resize-none"
            rows={3}
            maxLength={500}
            data-testid="input-message"
          />
          <div className="flex items-center justify-between mt-2">
            <p className="text-xs text-black/60">Sem links permitidos</p>
            <p className="text-xs text-black/60">{messageText.length}/500</p>
          </div>
        </div>

        {error && (
          <div className="flex items-center gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/30" data-testid="error-message">
            <AlertCircle className="w-5 h-5 text-red-700" />
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        <button
          type="submit"
          className="glass-button w-full"
          data-testid="button-send-message"
        >
          <Send className="w-5 h-5" />
          Enviar Mensagem
        </button>
      </form>
    </div>
  );
}
