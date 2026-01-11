import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings, BadgeCheck, Star, Package, Edit, LogOut } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import PetCard from '../components/PetCard';
import { mockPets } from '../data/mockData';
import { useToast } from '../hooks/use-toast';

const ProfileScreen = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [favoritedPets, setFavoritedPets] = useState([]);

  // Mock current user data
  const currentUser = {
    id: 'u1',
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@example.com',
    phone: '9876543210',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh',
    verified: true,
    premium: true,
    rating: 4.8,
    totalSales: 24,
    memberSince: '2023'
  };

  // Mock user's listings
  const myListings = mockPets.filter(pet => pet.seller.id === 's1');

  const handleFavorite = (petId) => {
    setFavoritedPets(prev => 
      prev.includes(petId)
        ? prev.filter(id => id !== petId)
        : [...prev, petId]
    );
  };

  const handleLogout = () => {
    toast({
      title: 'Logged Out',
      description: 'You have been logged out successfully',
    });
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 pt-12 pb-20 px-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-white">Profile</h1>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate('/settings')}
            className="text-white hover:bg-white/20"
          >
            <Settings className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Profile Card */}
      <div className="-mt-14 px-4 mb-6">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-start space-x-4 mb-4">
            <Avatar className="w-20 h-20">
              <AvatarImage src={currentUser.avatar} />
              <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-1">
                <h2 className="text-xl font-bold text-gray-900">{currentUser.name}</h2>
                {currentUser.verified && (
                  <BadgeCheck className="w-5 h-5 text-emerald-600" />
                )}
              </div>
              {currentUser.premium && (
                <Badge className="bg-orange-500 text-white text-xs px-3 py-1 mb-2 border-0">
                  Premium Member
                </Badge>
              )}
              <p className="text-sm text-gray-600">{currentUser.email}</p>
              <p className="text-sm text-gray-600">{currentUser.phone}</p>
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={() => navigate('/edit-profile')}
              className="flex-shrink-0"
            >
              <Edit className="w-4 h-4" />
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">{currentUser.totalSales}</p>
              <p className="text-xs text-gray-500">Sales</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center space-x-1">
                <Star className="w-5 h-5 text-orange-400 fill-current" />
                <p className="text-2xl font-bold text-gray-900">{currentUser.rating}</p>
              </div>
              <p className="text-xs text-gray-500">Rating</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">{myListings.length}</p>
              <p className="text-xs text-gray-500">Active Listings</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-4">
        <Tabs defaultValue="listings" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="listings">My Listings</TabsTrigger>
            <TabsTrigger value="sold">Sold</TabsTrigger>
          </TabsList>
          
          <TabsContent value="listings" className="mt-0">
            {myListings.length > 0 ? (
              <div className="grid grid-cols-2 gap-4">
                {myListings.map(pet => (
                  <PetCard
                    key={pet.id}
                    pet={pet}
                    onClick={(id) => navigate(`/pet/${id}`)}
                    onFavorite={handleFavorite}
                    isFavorited={favoritedPets.includes(pet.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 mb-4">No active listings</p>
                <Button
                  onClick={() => navigate('/create-listing')}
                  className="bg-emerald-500 hover:bg-emerald-600 text-white"
                >
                  Create Listing
                </Button>
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="sold" className="mt-0">
            <div className="text-center py-16">
              <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No sold items yet</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Logout Button */}
      <div className="px-4 mt-6">
        <Button
          onClick={handleLogout}
          variant="outline"
          className="w-full h-12 border-2 border-red-500 text-red-600 hover:bg-red-50 rounded-xl font-semibold"
        >
          <LogOut className="w-5 h-5 mr-2" />
          Logout
        </Button>
      </div>
    </div>
  );
};

export default ProfileScreen;
