import React, { useState, useEffect } from 'react';
import { Search, MapPin, Clock, Users, ChefHat, Home, Settings, Menu, X } from 'lucide-react';

// Sample recipe data
const SAMPLE_RECIPES = [
  {
    id: 1,
    name: "Classic Margherita Pizza",
    cuisine: "Italian",
    cookTime: 25,
    servings: 4,
    difficulty: "Easy",
    ingredients: ["Pizza dough", "Tomato sauce", "Fresh mozzarella", "Basil", "Olive oil"],
    instructions: "Stretch dough, add sauce and cheese, bake at 475°F for 12-15 minutes.",
    location: { lat: 42.3601, lng: -71.0589, name: "North End, Boston" }
  },
  {
    id: 2,
    name: "Chicken Pad Thai",
    cuisine: "Thai",
    cookTime: 30,
    servings: 4,
    difficulty: "Medium",
    ingredients: ["Rice noodles", "Chicken breast", "Eggs", "Bean sprouts", "Peanuts", "Tamarind paste"],
    instructions: "Soak noodles, stir-fry chicken, add noodles and sauce, top with peanuts.",
    location: { lat: 42.3505, lng: -71.0763, name: "Chinatown, Boston" }
  },
  {
    id: 3,
    name: "Greek Salad",
    cuisine: "Greek",
    cookTime: 10,
    servings: 2,
    difficulty: "Easy",
    ingredients: ["Cucumber", "Tomatoes", "Feta cheese", "Olives", "Red onion", "Olive oil"],
    instructions: "Chop vegetables, toss with oil and vinegar, top with feta.",
    location: { lat: 42.3554, lng: -71.0603, name: "Back Bay, Boston" }
  },
  {
    id: 4,
    name: "Beef Tacos",
    cuisine: "Mexican",
    cookTime: 20,
    servings: 6,
    difficulty: "Easy",
    ingredients: ["Ground beef", "Taco shells", "Lettuce", "Cheese", "Salsa", "Sour cream"],
    instructions: "Brown beef with spices, warm shells, assemble with toppings.",
    location: { lat: 42.3396, lng: -71.0818, name: "Mission Hill, Boston" }
  },
  {
    id: 5,
    name: "Sushi Rolls",
    cuisine: "Japanese",
    cookTime: 45,
    servings: 4,
    difficulty: "Hard",
    ingredients: ["Sushi rice", "Nori", "Salmon", "Avocado", "Cucumber", "Soy sauce"],
    instructions: "Prepare rice, lay nori, add fillings, roll tightly, slice.",
    location: { lat: 42.3488, lng: -71.0768, name: "Fenway, Boston" }
  }
];

// Recipe Finder Component
function RecipeFinder() {
  const [recipes] = useState(SAMPLE_RECIPES);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const filteredRecipes = recipes.filter(recipe =>
    recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    recipe.cuisine.toLowerCase().includes(searchTerm.toLowerCase()) ||
    recipe.ingredients.some(ing => ing.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const RecipeCard = ({ recipe }) => (
    <div 
      className="bg-white rounded-lg shadow-md p-4 mb-4 cursor-pointer hover:shadow-lg transition-shadow"
      onClick={() => setSelectedRecipe(recipe)}
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-lg font-semibold text-gray-800">{recipe.name}</h3>
        <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
          {recipe.cuisine}
        </span>
      </div>
      <div className="flex gap-4 text-sm text-gray-600 mb-3">
        <div className="flex items-center gap-1">
          <Clock size={16} />
          <span>{recipe.cookTime} min</span>
        </div>
        <div className="flex items-center gap-1">
          <Users size={16} />
          <span>{recipe.servings} servings</span>
        </div>
        <div className="flex items-center gap-1">
          <ChefHat size={16} />
          <span>{recipe.difficulty}</span>
        </div>
      </div>
      <div className="flex items-center gap-1 text-sm text-gray-500">
        <MapPin size={16} />
        <span>{recipe.location.name}</span>
      </div>
    </div>
  );

  const RecipeDetail = ({ recipe, onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-2xl font-bold text-gray-800">{recipe.name}</h2>
            <button 
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 text-2xl"
            >
              ×
            </button>
          </div>
          
          <div className="flex gap-3 mb-4">
            <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
              {recipe.cuisine}
            </span>
            <span className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full">
              {recipe.difficulty}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-6 text-center">
            <div>
              <Clock className="mx-auto mb-1 text-gray-600" size={24} />
              <p className="text-sm text-gray-600">Cook Time</p>
              <p className="font-semibold">{recipe.cookTime} min</p>
            </div>
            <div>
              <Users className="mx-auto mb-1 text-gray-600" size={24} />
              <p className="text-sm text-gray-600">Servings</p>
              <p className="font-semibold">{recipe.servings}</p>
            </div>
            <div>
              <MapPin className="mx-auto mb-1 text-gray-600" size={24} />
              <p className="text-sm text-gray-600">Location</p>
              <p className="font-semibold text-sm">{recipe.location.name}</p>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3">Ingredients</h3>
            <ul className="list-disc list-inside space-y-1">
              {recipe.ingredients.map((ing, idx) => (
                <li key={idx} className="text-gray-700">{ing}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3">Instructions</h3>
            <p className="text-gray-700 leading-relaxed">{recipe.instructions}</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="h-full overflow-y-auto pb-20">
      {/* Search Bar */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Search recipes, cuisines, ingredients..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Recipe List */}
      <div>
        <p className="text-gray-600 mb-4">
          Found {filteredRecipes.length} recipe{filteredRecipes.length !== 1 ? 's' : ''}
        </p>
        {filteredRecipes.map(recipe => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>

      {selectedRecipe && (
        <RecipeDetail recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} />
      )}
    </div>
  );
}

// Map Component - Playspaces
function MapScreen() {
  const [mapLoaded, setMapLoaded] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [filterType, setFilterType] = useState('all');

  // Sample playspace locations
  const playspaces = [
    { 
      id: 1, 
      name: "Christopher Columbus Park", 
      type: "Outdoor Playground", 
      lat: 42.3601, 
      lng: -71.0520, 
      address: "110 Atlantic Ave, Boston, MA",
      ageRange: "2-12 years",
      features: ["Playground", "Splash pad", "Waterfront views"],
      hours: "Dawn to dusk"
    },
    { 
      id: 2, 
      name: "Boston Common Playground", 
      type: "Outdoor Playground", 
      lat: 42.3541, 
      lng: -71.0656, 
      address: "Boston Common, Boston, MA",
      ageRange: "All ages",
      features: ["Swings", "Climbing structures", "Sandbox"],
      hours: "6am - 11pm"
    },
    { 
      id: 3, 
      name: "Frog Pond Spray Pool", 
      type: "Water Play", 
      lat: 42.3548, 
      lng: -71.0665, 
      address: "Boston Common, Boston, MA",
      ageRange: "All ages",
      features: ["Spray park", "Wading pool", "Seasonal"],
      hours: "Summer: 10am - 6pm"
    },
    { 
      id: 4, 
      name: "Urban Jungle Fun Center", 
      type: "Indoor Play", 
      lat: 42.3396, 
      lng: -71.0818, 
      address: "Mission Hill, Boston, MA",
      ageRange: "1-10 years",
      features: ["Soft play", "Ball pit", "Party rooms", "Cafe"],
      hours: "Mon-Sun: 9am - 7pm"
    },
    { 
      id: 5, 
      name: "Fenway Victory Gardens", 
      type: "Outdoor Park", 
      lat: 42.3448, 
      lng: -71.0995, 
      address: "Fenway, Boston, MA",
      ageRange: "All ages",
      features: ["Open space", "Gardens", "Walking paths"],
      hours: "Dawn to dusk"
    },
    { 
      id: 6, 
      name: "Peters Park Playground", 
      type: "Outdoor Playground", 
      lat: 42.3415, 
      lng: -71.0698, 
      address: "South End, Boston, MA",
      ageRange: "2-12 years",
      features: ["Modern equipment", "Basketball court", "Dog park nearby"],
      hours: "Dawn to dusk"
    },
    { 
      id: 7, 
      name: "Little Explorers Play Space", 
      type: "Indoor Play", 
      lat: 42.3505, 
      lng: -71.0763, 
      address: "Chinatown, Boston, MA",
      ageRange: "0-5 years",
      features: ["Toddler area", "Sensory play", "Parent lounge"],
      hours: "Tue-Sun: 10am - 5pm"
    },
    { 
      id: 8, 
      name: "Charles River Esplanade Playground", 
      type: "Outdoor Playground", 
      lat: 42.3561, 
      lng: -71.0742, 
      address: "Back Bay, Boston, MA",
      ageRange: "All ages",
      features: ["River views", "Bike path", "Picnic areas"],
      hours: "Dawn to dusk"
    }
  ];

  const filteredPlayspaces = filterType === 'all' 
    ? playspaces 
    : playspaces.filter(p => p.type === filterType);

  useEffect(() => {
    if (!window.google) {
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY_HERE`;
      script.async = true;
      script.onload = () => setMapLoaded(true);
      document.head.appendChild(script);
    } else {
      setMapLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (mapLoaded && window.google) {
      const map = new window.google.maps.Map(document.getElementById('mainMap'), {
        center: { lat: 42.3548, lng: -71.0656 },
        zoom: 13,
      });

      filteredPlayspaces.forEach(playspace => {
        const marker = new window.google.maps.Marker({
          position: { lat: playspace.lat, lng: playspace.lng },
          map: map,
          title: playspace.name,
        });

        const infoWindow = new window.google.maps.InfoWindow({
          content: `
            <div style="padding: 10px; max-width: 250px;">
              <h3 style="margin: 0 0 8px 0; font-size: 16px; font-weight: bold;">${playspace.name}</h3>
              <p style="margin: 4px 0; font-size: 13px; color: #666; font-weight: 600;">${playspace.type}</p>
              <p style="margin: 4px 0; font-size: 12px; color: #888;">Ages: ${playspace.ageRange}</p>
              <p style="margin: 4px 0; font-size: 12px; color: #888;">${playspace.hours}</p>
            </div>
          `
        });

        marker.addListener('click', () => {
          infoWindow.open(map, marker);
          setSelectedLocation(playspace);
        });
      });
    }
  }, [mapLoaded, filteredPlayspaces]);

  return (
    <div className="h-full overflow-y-auto pb-20">
      {/* Filter Buttons */}
      <div className="mb-4">
        <p className="text-sm text-gray-600 mb-2">Filter by type:</p>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilterType('all')}
            className={`px-4 py-2 rounded-full text-sm transition-colors ${
              filterType === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            All ({playspaces.length})
          </button>
          <button
            onClick={() => setFilterType('Outdoor Playground')}
            className={`px-4 py-2 rounded-full text-sm transition-colors ${
              filterType === 'Outdoor Playground'
                ? 'bg-green-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Outdoor Playgrounds
          </button>
          <button
            onClick={() => setFilterType('Indoor Play')}
            className={`px-4 py-2 rounded-full text-sm transition-colors ${
              filterType === 'Indoor Play'
                ? 'bg-purple-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Indoor Play
          </button>
          <button
            onClick={() => setFilterType('Water Play')}
            className={`px-4 py-2 rounded-full text-sm transition-colors ${
              filterType === 'Water Play'
                ? 'bg-cyan-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Water Play
          </button>
          <button
            onClick={() => setFilterType('Outdoor Park')}
            className={`px-4 py-2 rounded-full text-sm transition-colors ${
              filterType === 'Outdoor Park'
                ? 'bg-emerald-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Parks
          </button>
        </div>
        <p className="text-xs text-gray-500 mt-2">
          Showing {filteredPlayspaces.length} playspace{filteredPlayspaces.length !== 1 ? 's' : ''}
        </p>
      </div>

      <div id="mainMap" className="w-full h-[500px] rounded-lg shadow-lg mb-4"></div>
      
      {!mapLoaded && (
        <div className="flex items-center justify-center h-[500px] bg-gray-200 rounded-lg mb-4">
          <div className="text-center px-4">
            <MapPin className="mx-auto mb-3 text-gray-400" size={48} />
            <p className="text-gray-600 font-semibold mb-2">Playspace Map</p>
            <p className="text-sm text-gray-500">
              Add your Google Maps API key to enable interactive maps
            </p>
          </div>
        </div>
      )}

      {selectedLocation && (
        <div className="bg-white rounded-lg shadow-lg p-5 border-l-4 border-blue-600">
          <h3 className="font-bold text-xl text-gray-800 mb-3">{selectedLocation.name}</h3>
          
          <div className="flex items-center gap-2 mb-3">
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
              {selectedLocation.type}
            </span>
            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
              {selectedLocation.ageRange}
            </span>
          </div>

          <div className="space-y-2 mb-4">
            <p className="text-sm text-gray-600 flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 flex-shrink-0" />
              <span>{selectedLocation.address}</span>
            </p>
            <p className="text-sm text-gray-600 flex items-start gap-2">
              <Clock size={16} className="mt-0.5 flex-shrink-0" />
              <span>{selectedLocation.hours}</span>
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-700 mb-2">Features:</p>
            <div className="flex flex-wrap gap-2">
              {selectedLocation.features.map((feature, idx) => (
                <span 
                  key={idx}
                  className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 bg-blue-50 rounded-lg p-4">
        <h4 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
          <span className="text-xl">🎪</span>
          About This Map
        </h4>
        <p className="text-sm text-gray-700">
          Discover playspaces, playgrounds, and family-friendly locations in your area. 
          Filter by type to find exactly what you're looking for - from outdoor playgrounds 
          to indoor play centers and splash pads.
        </p>
      </div>
    </div>
  );
}

// Home Component (Placeholder)
function HomeScreen() {
  return (
    <div className="h-full overflow-y-auto pb-20">
      <div className="text-center py-12">
        <Home className="mx-auto mb-4 text-blue-600" size={64} />
        <h2 className="text-2xl font-bold text-gray-800 mb-3">Welcome to Your App</h2>
        <p className="text-gray-600 mb-6">Your home dashboard will go here</p>
        <div className="bg-blue-50 rounded-lg p-6 max-w-md mx-auto">
          <p className="text-sm text-gray-700">
            This is a placeholder for your home screen. You can add:
          </p>
          <ul className="mt-3 text-sm text-left text-gray-700 space-y-2">
            <li>• Featured content from your Wix site</li>
            <li>• Quick access buttons</li>
            <li>• Recent activity</li>
            <li>• Notifications</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

// Settings Component (Placeholder)
function SettingsScreen() {
  return (
    <div className="h-full overflow-y-auto pb-20">
      <div className="space-y-4">
        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="font-semibold text-gray-800 mb-2">Account</h3>
          <p className="text-sm text-gray-600">Wix account integration will go here</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="font-semibold text-gray-800 mb-2">Notifications</h3>
          <p className="text-sm text-gray-600">Push notification preferences</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="font-semibold text-gray-800 mb-2">Preferences</h3>
          <p className="text-sm text-gray-600">App settings and preferences</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="font-semibold text-gray-800 mb-2">About</h3>
          <p className="text-sm text-gray-600">Version 1.0.0</p>
        </div>
      </div>
    </div>
  );
}

// Main App Component
export default function MobileApp() {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  const screens = {
    home: { title: 'Home', icon: Home, component: HomeScreen },
    recipes: { title: 'Recipes', icon: ChefHat, component: RecipeFinder },
    map: { title: 'Playspaces', icon: MapPin, component: MapScreen },
    settings: { title: 'Settings', icon: Settings, component: SettingsScreen },
  };

  const CurrentComponent = screens[currentScreen].component;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 shadow-lg flex items-center justify-between">
        <h1 className="text-xl font-bold">{screens[currentScreen].title}</h1>
        <button 
          onClick={() => setMenuOpen(!menuOpen)}
          className="p-2 hover:bg-blue-500 rounded-lg transition-colors"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Side Menu Overlay */}
      {menuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setMenuOpen(false)}
        >
          <div 
            className="absolute right-0 top-0 bottom-0 w-64 bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Menu</h2>
              <nav className="space-y-2">
                {Object.entries(screens).map(([key, screen]) => {
                  const Icon = screen.icon;
                  return (
                    <button
                      key={key}
                      onClick={() => {
                        setCurrentScreen(key);
                        setMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors ${
                        currentScreen === key
                          ? 'bg-blue-100 text-blue-700 font-semibold'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {Icon && <Icon size={20} />}
                      {!Icon && <span className="text-xl">🎯</span>}
                      {screen.title}
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 p-6">
        <CurrentComponent />
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
        <div className="flex justify-around items-center py-3">
          {Object.entries(screens).slice(0, 4).map(([key, screen]) => {
            const Icon = screen.icon;
            return (
              <button
                key={key}
                onClick={() => setCurrentScreen(key)}
                className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
                  currentScreen === key
                    ? 'text-blue-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {Icon && <Icon size={24} />}
                {!Icon && <span className="text-2xl">🎯</span>}
                <span className="text-xs font-medium">{screen.title}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}