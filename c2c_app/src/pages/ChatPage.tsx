import { useState } from 'react';
import { conversations, messages, getUser, timeAgo } from '../data/mockData';
import { showToast } from '../components/Toast';

export default function ChatPage() {
  const [activeConv, setActiveConv] = useState(conversations[0]?.id);
  const [newMsg, setNewMsg] = useState('');
  const [localMsgs, setLocalMsgs] = useState(messages);

  const activeUser = conversations.find(c => c.id === activeConv);
  const user = activeUser ? getUser(activeUser.userId) : undefined;

  const convMessages = activeUser ? localMsgs.filter(m =>
    (m.senderId === activeUser.userId && m.receiverId === 1) ||
    (m.senderId === 1 && m.receiverId === activeUser.userId)
  ) : [];

  const handleSend = () => {
    if (!newMsg.trim() || !activeUser) return;
    setLocalMsgs([...localMsgs, {
      id: Date.now(), senderId: 1, receiverId: activeUser.userId,
      content: newMsg, timestamp: new Date().toISOString(), isRead: true,
    }]);
    setNewMsg('');
    showToast('Message sent!');
  };

  return (
    <div className="page">
      <div className="container" style={{ height: 'calc(100vh - 96px)' }}>
        <div style={{ display: 'flex', gap: 0, height: '100%', borderRadius: 'var(--radius-xl)', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
          {/* Contact List */}
          <div style={{ width: 300, background: 'var(--bg-glass)', borderRight: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: 16, borderBottom: '1px solid var(--border-color)' }}>
              <h2 style={{ fontSize: '1.2rem', marginBottom: 12 }}>💬 Chats</h2>
              <input className="input" placeholder="🔍 Search conversations..." style={{ width: '100%', fontSize: '0.85rem' }} />
            </div>
            <div style={{ flex: 1, overflowY: 'auto' }}>
              {conversations.map(conv => {
                const u = getUser(conv.userId);
                return (
                  <div key={conv.id} onClick={() => setActiveConv(conv.id)}
                    style={{
                      padding: '14px 16px', cursor: 'pointer', display: 'flex', gap: 12, alignItems: 'center',
                      background: activeConv === conv.id ? 'rgba(102,126,234,0.1)' : 'transparent',
                      borderLeft: activeConv === conv.id ? '3px solid var(--accent-primary)' : '3px solid transparent',
                      transition: 'all 0.15s',
                    }}>
                    <div className="nav-avatar" style={{ width: 40, height: 40, fontSize: '0.8rem', flexShrink: 0 }}>{u?.initials}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 2 }}>
                        <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{u?.name}</span>
                        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{timeAgo(conv.timestamp)}</span>
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {conv.lastMessage}
                      </div>
                    </div>
                    {conv.unread > 0 && <span className="nav-badge" style={{ position: 'static', width: 20, height: 20 }}>{conv.unread}</span>}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Chat Area */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: 'var(--bg-secondary)' }}>
            {user ? (
              <>
                <div style={{ padding: '12px 20px', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div className="nav-avatar" style={{ width: 36, height: 36, fontSize: '0.8rem' }}>{user.initials}</div>
                  <div><div style={{ fontWeight: 600 }}>{user.name}</div><div style={{ fontSize: '0.75rem', color: 'var(--text-success)' }}>● Online</div></div>
                </div>

                <div style={{ flex: 1, overflowY: 'auto', padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {convMessages.map(msg => (
                    <div key={msg.id} style={{
                      alignSelf: msg.senderId === 1 ? 'flex-end' : 'flex-start',
                      maxWidth: '70%',
                    }}>
                      <div style={{
                        padding: '10px 16px', borderRadius: 16, fontSize: '0.9rem', lineHeight: 1.5,
                        background: msg.senderId === 1 ? 'var(--accent-gradient)' : 'var(--bg-glass)',
                        border: msg.senderId === 1 ? 'none' : '1px solid var(--border-color)',
                      }}>
                        {msg.content}
                      </div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: 4, textAlign: msg.senderId === 1 ? 'right' : 'left' }}>
                        {timeAgo(msg.timestamp)}
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ padding: 16, borderTop: '1px solid var(--border-color)', display: 'flex', gap: 8 }}>
                  <button className="btn-icon" onClick={() => showToast('Attachment would open', 'info')}>📎</button>
                  <input className="input" style={{ flex: 1, borderRadius: 'var(--radius-full)' }}
                    placeholder="Type a message..." value={newMsg}
                    onChange={e => setNewMsg(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleSend()} />
                  <button className="btn btn-primary" style={{ borderRadius: 'var(--radius-full)', paddingInline: 20 }} onClick={handleSend}>
                    Send
                  </button>
                </div>
              </>
            ) : (
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                  <div style={{ fontSize: '3rem', marginBottom: 12 }}>💬</div>
                  <p>Select a conversation to start chatting</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
