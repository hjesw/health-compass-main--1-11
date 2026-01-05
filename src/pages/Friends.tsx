import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { 
  Users, 
  UserPlus, 
  Search,
  Trophy,
  TrendingUp,
  Heart,
  MessageCircle,
  Check,
  X,
  Crown,
  Medal,
  Award,
  Send,
  Sparkles
} from 'lucide-react';

interface Friend {
  id: string;
  name: string;
  avatar: string;
  healthScore: number;
  weeklyScans: number;
  streak: number;
  status: 'online' | 'offline';
}

interface FriendRequest {
  id: string;
  name: string;
  avatar: string;
  mutualFriends: number;
}

interface Message {
  id: string;
  friendId: string;
  text: string;
  sender: 'me' | 'friend';
  timestamp: string;
}

interface Cheer {
  id: string;
  friendId: string;
  friendName: string;
  type: string;
  timestamp: string;
}

const mockFriends: Friend[] = [
  { id: '1', name: 'Sarah Chen', avatar: '', healthScore: 85, weeklyScans: 12, streak: 14, status: 'online' },
  { id: '2', name: 'Mike Wilson', avatar: '', healthScore: 72, weeklyScans: 8, streak: 7, status: 'offline' },
  { id: '3', name: 'Emily Parker', avatar: '', healthScore: 91, weeklyScans: 15, streak: 21, status: 'online' },
  { id: '4', name: 'David Kim', avatar: '', healthScore: 68, weeklyScans: 5, streak: 3, status: 'offline' },
];

const mockRequests: FriendRequest[] = [
  { id: '5', name: 'Jessica Lee', avatar: '', mutualFriends: 3 },
  { id: '6', name: 'Tom Anderson', avatar: '', mutualFriends: 1 },
];

const mockSuggestions: FriendRequest[] = [
  { id: '7', name: 'Rachel Green', avatar: '', mutualFriends: 5 },
  { id: '8', name: 'Chris Evans', avatar: '', mutualFriends: 2 },
  { id: '9', name: 'Nina Patel', avatar: '', mutualFriends: 4 },
];

const cheerTypes = [
  { emoji: '🎉', text: 'Great job on your streak!' },
  { emoji: '💪', text: 'Keep up the healthy eating!' },
  { emoji: '🌟', text: "You're doing amazing!" },
  { emoji: '🥗', text: 'Love your food choices!' },
  { emoji: '🏆', text: 'Health champion!' },
];

export default function Friends() {
  const { toast } = useToast();
  const [friends, setFriends] = useLocalStorage<Friend[]>('friends', mockFriends);
  const [requests, setRequests] = useLocalStorage<FriendRequest[]>('friendRequests', mockRequests);
  const [messages, setMessages] = useLocalStorage<Message[]>('friendMessages', []);
  const [cheers, setCheers] = useLocalStorage<Cheer[]>('cheers', []);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFriend, setSelectedFriend] = useState<Friend | null>(null);
  const [messageText, setMessageText] = useState('');
  const [messageDialogOpen, setMessageDialogOpen] = useState(false);
  const [cheerDialogOpen, setCheerDialogOpen] = useState(false);
  
  const handleAcceptRequest = (id: string) => {
    const request = requests.find(r => r.id === id);
    if (request) {
      const newFriend: Friend = {
        id: request.id,
        name: request.name,
        avatar: request.avatar,
        healthScore: Math.floor(Math.random() * 30) + 60,
        weeklyScans: Math.floor(Math.random() * 15) + 1,
        streak: Math.floor(Math.random() * 20) + 1,
        status: 'offline'
      };
      setFriends([...friends, newFriend]);
      setRequests(requests.filter(r => r.id !== id));
      toast({
        title: "Friend added!",
        description: `${request.name} is now your friend.`,
      });
    }
  };

  const handleRejectRequest = (id: string) => {
    setRequests(requests.filter(r => r.id !== id));
    toast({
      title: "Request declined",
      description: "Friend request has been removed.",
    });
  };

  const handleAddFriend = (suggestion: FriendRequest) => {
    toast({
      title: "Friend request sent!",
      description: `Request sent to ${suggestion.name}.`,
    });
  };

  const handleSendMessage = () => {
    if (!messageText.trim() || !selectedFriend) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      friendId: selectedFriend.id,
      text: messageText,
      sender: 'me',
      timestamp: new Date().toISOString()
    };

    setMessages([...messages, newMessage]);
    setMessageText('');

    // Simulate reply
    setTimeout(() => {
      const replyMessages = [
        "That's awesome! Keep up the great work! 🎉",
        "Thanks for sharing! How's your health journey going?",
        "Love it! We should compare our scans sometime!",
        "Nice! I've been trying to eat healthier too!",
      ];
      const reply: Message = {
        id: (Date.now() + 1).toString(),
        friendId: selectedFriend.id,
        text: replyMessages[Math.floor(Math.random() * replyMessages.length)],
        sender: 'friend',
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, reply]);
    }, 1500);

    toast({
      title: "Message sent!",
      description: `Your message was sent to ${selectedFriend.name}.`,
    });
  };

  const handleSendCheer = (cheerType: typeof cheerTypes[0]) => {
    if (!selectedFriend) return;

    const newCheer: Cheer = {
      id: Date.now().toString(),
      friendId: selectedFriend.id,
      friendName: selectedFriend.name,
      type: `${cheerType.emoji} ${cheerType.text}`,
      timestamp: new Date().toISOString()
    };

    setCheers([...cheers, newCheer]);
    setCheerDialogOpen(false);
    setSelectedFriend(null);

    toast({
      title: "Cheer sent! 🎉",
      description: `You cheered ${selectedFriend.name}: "${cheerType.text}"`,
    });
  };

  const getFriendMessages = (friendId: string) => {
    return messages.filter(m => m.friendId === friendId);
  };

  const leaderboard = [...friends].sort((a, b) => b.healthScore - a.healthScore);

  const getRankIcon = (index: number) => {
    switch (index) {
      case 0: return <Crown className="w-5 h-5 text-warning" />;
      case 1: return <Medal className="w-5 h-5 text-muted-foreground" />;
      case 2: return <Award className="w-5 h-5 text-coral" />;
      default: return <span className="w-5 text-center text-muted-foreground">{index + 1}</span>;
    }
  };

  return (
    <Layout>
      <div className="p-8 max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-glow">
              <Users className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Friends</h1>
              <p className="text-muted-foreground">Track progress together with friends</p>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search friends..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-muted border-border"
          />
        </div>

        <Tabs defaultValue="friends" className="space-y-6">
          <TabsList className="grid grid-cols-4 w-full bg-muted">
            <TabsTrigger value="friends">Friends ({friends.length})</TabsTrigger>
            <TabsTrigger value="requests">Requests ({requests.length})</TabsTrigger>
            <TabsTrigger value="suggestions">Discover</TabsTrigger>
            <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
          </TabsList>

          <TabsContent value="friends">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {friends
                .filter(f => f.name.toLowerCase().includes(searchQuery.toLowerCase()))
                .map((friend) => (
                  <Card key={friend.id} className="glass-card">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <div className="relative">
                          <Avatar className="w-14 h-14">
                            <AvatarImage src={friend.avatar} />
                            <AvatarFallback className="bg-primary/20 text-primary">
                              {friend.name.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-card ${
                            friend.status === 'online' ? 'bg-mint' : 'bg-muted-foreground'
                          }`} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-semibold text-foreground">{friend.name}</h3>
                            <Badge className="bg-primary/20 text-primary border-primary/30">
                              {friend.streak} day streak 🔥
                            </Badge>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-muted-foreground">Health Score</span>
                              <span className="text-foreground font-medium">{friend.healthScore}/100</span>
                            </div>
                            <Progress value={friend.healthScore} className="h-2" />
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <TrendingUp className="w-4 h-4" />
                                {friend.weeklyScans} scans this week
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2 mt-4 pt-4 border-t border-border">
                        <Dialog open={messageDialogOpen && selectedFriend?.id === friend.id} onOpenChange={(open) => {
                          setMessageDialogOpen(open);
                          if (open) setSelectedFriend(friend);
                        }}>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm" className="flex-1">
                              <MessageCircle className="w-4 h-4 mr-2" />
                              Message
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="bg-card border-border">
                            <DialogHeader>
                              <DialogTitle className="text-foreground">Chat with {friend.name}</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div className="h-64 overflow-y-auto space-y-3 p-3 bg-muted/50 rounded-xl">
                                {getFriendMessages(friend.id).length === 0 ? (
                                  <p className="text-center text-muted-foreground text-sm">No messages yet. Start the conversation!</p>
                                ) : (
                                  getFriendMessages(friend.id).map((msg) => (
                                    <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                                      <div className={`max-w-[80%] p-3 rounded-xl ${
                                        msg.sender === 'me' 
                                          ? 'bg-primary text-primary-foreground' 
                                          : 'bg-muted text-foreground'
                                      }`}>
                                        <p className="text-sm">{msg.text}</p>
                                        <p className="text-xs opacity-70 mt-1">
                                          {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </p>
                                      </div>
                                    </div>
                                  ))
                                )}
                              </div>
                              <div className="flex gap-2">
                                <Textarea
                                  placeholder="Type a message..."
                                  value={messageText}
                                  onChange={(e) => setMessageText(e.target.value)}
                                  className="bg-muted border-border resize-none"
                                  rows={2}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter' && !e.shiftKey) {
                                      e.preventDefault();
                                      handleSendMessage();
                                    }
                                  }}
                                />
                                <Button onClick={handleSendMessage} className="self-end">
                                  <Send className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>

                        <Dialog open={cheerDialogOpen && selectedFriend?.id === friend.id} onOpenChange={(open) => {
                          setCheerDialogOpen(open);
                          if (open) setSelectedFriend(friend);
                        }}>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm" className="flex-1">
                              <Heart className="w-4 h-4 mr-2" />
                              Cheer
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="bg-card border-border">
                            <DialogHeader>
                              <DialogTitle className="text-foreground flex items-center gap-2">
                                <Sparkles className="w-5 h-5 text-warning" />
                                Send a cheer to {friend.name}
                              </DialogTitle>
                            </DialogHeader>
                            <div className="grid grid-cols-1 gap-3">
                              {cheerTypes.map((cheer, index) => (
                                <Button
                                  key={index}
                                  variant="outline"
                                  className="justify-start text-left h-auto py-3"
                                  onClick={() => handleSendCheer(cheer)}
                                >
                                  <span className="text-2xl mr-3">{cheer.emoji}</span>
                                  <span className="text-foreground">{cheer.text}</span>
                                </Button>
                              ))}
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </TabsContent>

          <TabsContent value="requests">
            {requests.length === 0 ? (
              <Card className="glass-card">
                <CardContent className="py-12 text-center">
                  <UserPlus className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">No pending friend requests</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {requests.map((request) => (
                  <Card key={request.id} className="glass-card">
                    <CardContent className="py-4">
                      <div className="flex items-center gap-4">
                        <Avatar className="w-12 h-12">
                          <AvatarImage src={request.avatar} />
                          <AvatarFallback className="bg-primary/20 text-primary">
                            {request.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <h3 className="font-semibold text-foreground">{request.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            {request.mutualFriends} mutual friends
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <Button 
                            size="sm"
                            className="bg-mint text-mint-foreground hover:bg-mint/90"
                            onClick={() => handleAcceptRequest(request.id)}
                          >
                            <Check className="w-4 h-4 mr-1" />
                            Accept
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleRejectRequest(request.id)}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="suggestions">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-foreground">People You May Know</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockSuggestions.map((suggestion) => (
                  <div key={suggestion.id} className="flex items-center gap-4 p-3 bg-muted/50 rounded-xl">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={suggestion.avatar} />
                      <AvatarFallback className="bg-primary/20 text-primary">
                        {suggestion.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">{suggestion.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {suggestion.mutualFriends} mutual friends
                      </p>
                    </div>
                    <Button 
                      size="sm"
                      className="bg-gradient-to-r from-primary to-secondary text-primary-foreground"
                      onClick={() => handleAddFriend(suggestion)}
                    >
                      <UserPlus className="w-4 h-4 mr-2" />
                      Add Friend
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="leaderboard">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <Trophy className="w-5 h-5 text-warning" />
                  Weekly Leaderboard
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {leaderboard.map((friend, index) => (
                    <div 
                      key={friend.id} 
                      className={`flex items-center gap-4 p-4 rounded-xl ${
                        index === 0 ? 'bg-warning/10 border border-warning/30' : 'bg-muted/50'
                      }`}
                    >
                      <div className="w-8 flex justify-center">
                        {getRankIcon(index)}
                      </div>
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={friend.avatar} />
                        <AvatarFallback className="bg-primary/20 text-primary">
                          {friend.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h3 className="font-medium text-foreground">{friend.name}</h3>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <span>{friend.weeklyScans} scans</span>
                          <span>•</span>
                          <span>{friend.streak} day streak</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold gradient-text">{friend.healthScore}</div>
                        <div className="text-xs text-muted-foreground">health score</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
