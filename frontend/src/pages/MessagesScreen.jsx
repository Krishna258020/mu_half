import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageSquare } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';

const MessagesScreen = () => {
  const navigate = useNavigate();

  // Mock conversations
  const conversations = [
    {
      id: '1',
      user: {
        name: 'Priya Sharma',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya'
      },
      lastMessage: 'Is the Persian cat still available?',
      timestamp: '2 min ago',
      unread: 2,
      petName: 'Persian Cat'
    },
    {
      id: '2',
      user: {
        name: 'Amit Patel',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amit'
      },
      lastMessage: 'When can I come to see the puppy?',
      timestamp: '1 hour ago',
      unread: 0,
      petName: 'Labrador Puppy'
    },
    {
      id: '3',
      user: {
        name: 'Sneha Desai',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sneha'
      },
      lastMessage: 'Thank you for the information!',
      timestamp: '3 hours ago',
      unread: 0,
      petName: 'Budgerigar Pair'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="px-4 py-6">
          <h1 className="text-2xl font-bold text-gray-900">Messages</h1>
          <p className="text-sm text-gray-600 mt-1">
            {conversations.filter(c => c.unread > 0).length} unread
          </p>
        </div>
      </div>

      {/* Conversations */}
      <div className="divide-y divide-gray-100">
        {conversations.length > 0 ? (
          conversations.map(conversation => (
            <div
              key={conversation.id}
              onClick={() => navigate(`/chat/${conversation.user.name}`)}
              className="bg-white px-4 py-4 hover:bg-gray-50 cursor-pointer transition-colors"
            >
              <div className="flex items-start space-x-3">
                <Avatar className="w-12 h-12 flex-shrink-0">
                  <AvatarImage src={conversation.user.avatar} />
                  <AvatarFallback>{conversation.user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 text-sm">
                        {conversation.user.name}
                      </h3>
                      <p className="text-xs text-emerald-600">{conversation.petName}</p>
                    </div>
                    <div className="flex items-center space-x-2 flex-shrink-0 ml-2">
                      <span className="text-xs text-gray-500">{conversation.timestamp}</span>
                      {conversation.unread > 0 && (
                        <Badge className="bg-emerald-500 text-white text-xs px-2 py-0 min-w-[20px] h-5 flex items-center justify-center border-0">
                          {conversation.unread}
                        </Badge>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-1">
                    {conversation.lastMessage}
                  </p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <MessageSquare className="w-10 h-10 text-gray-300" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No Messages Yet</h3>
            <p className="text-gray-600 text-center px-8">
              Start a conversation with sellers to see messages here
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MessagesScreen;
