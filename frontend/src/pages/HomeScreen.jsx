import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, SlidersHorizontal, MapPin } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import PetCard from '../components/PetCard';
import { mockPets, petCategories } from '../data/mockData';

const HomeScreen = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [favoritedPets, setFavoritedPets] = useState([]);

  const handleFavorite = (petId) => {
    setFavoritedPets(prev => 
      prev.includes(petId)
        ? prev.filter(id => id !== petId)
        : [...prev, petId]
    );
  };

  const filteredPets = mockPets.filter(pet => {
    const matchesCategory = selectedCategory === 'all' || pet.category === selectedCategory;
    const matchesSearch = pet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          pet.breed.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="px-4 py-4">
          {/* Location */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-emerald-600" />
              <div>
                <p className="text-xs text-gray-500">Your Location</p>
                <p className="text-sm font-semibold text-gray-900">Mumbai, India</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="text-emerald-600"
            >
              Change
            </Button>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search for pets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-11 pr-12 h-11 border-2 border-gray-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500"
            />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate('/filters')}
              className="absolute right-1 top-1/2 -translate-y-1/2 text-gray-500 hover:text-emerald-600"
            >
              <SlidersHorizontal className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="px-4 pb-3 overflow-x-auto scrollbar-hide">
          <div className="flex space-x-2">
            {petCategories.map(category => (
              <Badge
                key={category.id}
                variant={selectedCategory === category.id ? 'default' : 'outline'}
                className={`cursor-pointer px-4 py-2 rounded-full whitespace-nowrap transition-all duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-emerald-500 text-white hover:bg-emerald-600 border-0'
                    : 'border-2 border-gray-300 text-gray-700 hover:border-emerald-500'
                }`}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.name}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Pets Grid */}
      <div className="px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">
            {selectedCategory === 'all' ? 'All Pets' : petCategories.find(c => c.id === selectedCategory)?.name}
            <span className="text-gray-500 font-normal ml-2">({filteredPets.length})</span>
          </h2>
        </div>

        {filteredPets.length > 0 ? (
          <div className="grid grid-cols-2 gap-4">
            {filteredPets.map(pet => (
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
            <p className="text-gray-500">No pets found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomeScreen;
