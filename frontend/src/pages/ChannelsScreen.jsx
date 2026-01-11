import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MessageCircle, Share2, Pause, Play, Volume2, VolumeX, MoreVertical, BadgeCheck } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { mockChannels } from '../data/channelsData';
import { useToast } from '../hooks/use-toast';

const ChannelsScreen = () => {
  const { toast } = useToast();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [likedChannels, setLikedChannels] = useState([]);
  const videoRefs = useRef([]);
  const containerRef = useRef(null);

  const currentChannel = mockChannels[currentIndex];
  const isLiked = likedChannels.includes(currentChannel?.id);

  // Handle video playback
  useEffect(() => {
    const currentVideo = videoRefs.current[currentIndex];
    if (currentVideo) {
      if (isPlaying) {
        currentVideo.play().catch(err => console.log('Play error:', err));
      } else {
        currentVideo.pause();
      }
    }

    // Pause other videos
    videoRefs.current.forEach((video, index) => {
      if (video && index !== currentIndex) {
        video.pause();
      }
    });
  }, [currentIndex, isPlaying]);

  // Handle mute
  useEffect(() => {
    const currentVideo = videoRefs.current[currentIndex];
    if (currentVideo) {
      currentVideo.muted = isMuted;
    }
  }, [isMuted, currentIndex]);

  // Handle scroll navigation
  const handleScroll = (e) => {
    const container = containerRef.current;
    if (!container) return;

    const scrollTop = container.scrollTop;
    const itemHeight = container.clientHeight;
    const newIndex = Math.round(scrollTop / itemHeight);

    if (newIndex !== currentIndex && newIndex >= 0 && newIndex < mockChannels.length) {
      setCurrentIndex(newIndex);
      setIsPlaying(true);
    }
  };

  const handleLike = () => {
    setLikedChannels(prev => 
      prev.includes(currentChannel.id)
        ? prev.filter(id => id !== currentChannel.id)
        : [...prev, currentChannel.id]
    );
  };

  const handleComment = () => {
    toast({
      title: 'Comments',
      description: 'Comment feature coming soon!',
    });
  };

  const handleShare = () => {
    toast({
      title: 'Shared!',
      description: 'Video link copied to clipboard',
    });
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      {/* Video Container */}
      <div 
        ref={containerRef}
        className="w-full h-full overflow-y-scroll snap-y snap-mandatory scrollbar-hide"
        onScroll={handleScroll}
      >
        {mockChannels.map((channel, index) => (
          <div 
            key={channel.id} 
            className="relative w-full h-screen snap-start snap-always flex items-center justify-center bg-black"
          >
            {/* Video */}
            <video
              ref={el => videoRefs.current[index] = el}
              src={channel.videoUrl}
              className="w-full h-full object-contain"
              loop
              playsInline
              muted={isMuted}
              onClick={togglePlayPause}
            />

            {/* Play/Pause Overlay */}
            <AnimatePresence>
              {!isPlaying && index === currentIndex && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="absolute inset-0 flex items-center justify-center pointer-events-none"
                >
                  <div className="bg-black/50 rounded-full p-6">
                    <Play className="w-16 h-16 text-white fill-white" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Gradient Overlays */}
            <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/60 to-transparent pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />

            {/* Top Controls */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
              <h1 className="text-white font-bold text-xl">Channels</h1>
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/20"
              >
                <MoreVertical className="w-6 h-6" />
              </Button>
            </div>

            {/* User Info & Caption */}
            <div className="absolute bottom-20 left-4 right-20 z-10">
              {/* User Info */}
              <div className="flex items-center space-x-3 mb-3">
                <Avatar className="w-12 h-12 border-2 border-white">
                  <AvatarImage src={channel.userAvatar} />
                  <AvatarFallback>{channel.userName.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="flex items-center space-x-1">
                    <span className="text-white font-semibold">{channel.userName}</span>
                    {channel.verified && (
                      <BadgeCheck className="w-4 h-4 text-blue-400" />
                    )}
                  </div>
                </div>
                <Button
                  size="sm"
                  className="ml-auto bg-white text-black hover:bg-gray-200 font-semibold px-6 h-8"
                >
                  Follow
                </Button>
              </div>

              {/* Caption */}
              <p className="text-white text-sm leading-relaxed">
                {channel.caption}
              </p>
            </div>

            {/* Right Action Buttons */}
            <div className="absolute bottom-32 right-4 flex flex-col items-center space-y-6 z-10">
              {/* Like */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={handleLike}
                className="flex flex-col items-center space-y-1"
              >
                <div className="bg-black/30 rounded-full p-3">
                  <Heart 
                    className={`w-7 h-7 transition-colors ${
                      isLiked ? 'fill-red-500 text-red-500' : 'text-white'
                    }`}
                  />
                </div>
                <span className="text-white text-xs font-semibold">
                  {formatNumber(channel.likes + (isLiked ? 1 : 0))}
                </span>
              </motion.button>

              {/* Comment */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={handleComment}
                className="flex flex-col items-center space-y-1"
              >
                <div className="bg-black/30 rounded-full p-3">
                  <MessageCircle className="w-7 h-7 text-white" />
                </div>
                <span className="text-white text-xs font-semibold">
                  {formatNumber(channel.comments)}
                </span>
              </motion.button>

              {/* Share */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={handleShare}
                className="flex flex-col items-center space-y-1"
              >
                <div className="bg-black/30 rounded-full p-3">
                  <Share2 className="w-7 h-7 text-white" />
                </div>
                <span className="text-white text-xs font-semibold">
                  {formatNumber(channel.shares)}
                </span>
              </motion.button>

              {/* Mute Toggle */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsMuted(!isMuted)}
                className="flex flex-col items-center space-y-1 mt-4"
              >
                <div className="bg-black/30 rounded-full p-3">
                  {isMuted ? (
                    <VolumeX className="w-6 h-6 text-white" />
                  ) : (
                    <Volume2 className="w-6 h-6 text-white" />
                  )}
                </div>
              </motion.button>
            </div>
          </div>
        ))}
      </div>

      {/* Progress Indicator */}
      <div className="absolute top-16 right-4 flex flex-col space-y-1 z-20">
        {mockChannels.map((_, index) => (
          <div
            key={index}
            className={`w-1 rounded-full transition-all ${
              index === currentIndex 
                ? 'h-8 bg-white' 
                : 'h-1 bg-white/40'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default ChannelsScreen;
