import { useState } from 'react';
import {
  Star,
  AlertTriangle,
  HelpCircle,
  Target,
  Filter,
  Download,
  BarChart3,
  Grid3x3,
  Clock,
  TrendingUp,
  TrendingDown
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

interface MenuEngineeringProps {
  onNavigate?: (screen: string) => void;
}

interface MenuItem {
  id: string;
  name: string;
  category: string;
  unitsSold: number;
  revenue: number;
  foodCost: number;
  contributionMargin: number;
  price: number;
  foodCostPercent: number;
  popularityIndex: number;
  profitabilityIndex: number;
  classification: 'Star' | 'Plowhorse' | 'Puzzle' | 'Dog';
  recommendation: string;
}

const mockMenuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Grilled Salmon',
    category: 'Main Course',
    unitsSold: 485,
    revenue: 63050,
    foodCost: 18915,
    contributionMargin: 44135,
    price: 130,
    foodCostPercent: 30,
    popularityIndex: 92,
    profitabilityIndex: 88,
    classification: 'Star',
    recommendation: 'Keep as is. Consider premium placement on menu.'
  },
  {
    id: '2',
    name: 'Chicken Caesar Salad',
    category: 'Salads',
    unitsSold: 720,
    revenue: 50400,
    foodCost: 15120,
    contributionMargin: 35280,
    price: 70,
    foodCostPercent: 30,
    popularityIndex: 95,
    profitabilityIndex: 45,
    classification: 'Plowhorse',
    recommendation: 'Increase price slightly or reduce portion size.'
  },
  {
    id: '3',
    name: 'Wagyu Beef Tenderloin',
    category: 'Main Course',
    unitsSold: 145,
    revenue: 43500,
    foodCost: 13050,
    contributionMargin: 30450,
    price: 300,
    foodCostPercent: 30,
    popularityIndex: 28,
    profitabilityIndex: 92,
    classification: 'Puzzle',
    recommendation: 'Promote heavily or consider repositioning.'
  },
  {
    id: '4',
    name: 'Margherita Pizza',
    category: 'Pizza',
    unitsSold: 890,
    revenue: 44500,
    foodCost: 13350,
    contributionMargin: 31150,
    price: 50,
    foodCostPercent: 30,
    popularityIndex: 98,
    profitabilityIndex: 42,
    classification: 'Plowhorse',
    recommendation: 'Popular but low margin. Consider upsells.'
  },
  {
    id: '5',
    name: 'Truffle Risotto',
    category: 'Main Course',
    unitsSold: 380,
    revenue: 68400,
    foodCost: 20520,
    contributionMargin: 47880,
    price: 180,
    foodCostPercent: 30,
    popularityIndex: 72,
    profitabilityIndex: 95,
    classification: 'Star',
    recommendation: 'Excellent performer. Feature prominently.'
  },
  {
    id: '6',
    name: 'Fish Tacos',
    category: 'Appetizers',
    unitsSold: 220,
    revenue: 11000,
    foodCost: 4400,
    contributionMargin: 6600,
    price: 50,
    foodCostPercent: 40,
    popularityIndex: 42,
    profitabilityIndex: 35,
    classification: 'Dog',
    recommendation: 'Consider removing or complete redesign.'
  },
  {
    id: '7',
    name: 'Lamb Chops',
    category: 'Main Course',
    unitsSold: 165,
    revenue: 41250,
    foodCost: 14850,
    contributionMargin: 26400,
    price: 250,
    foodCostPercent: 36,
    popularityIndex: 32,
    profitabilityIndex: 78,
    classification: 'Puzzle',
    recommendation: 'Improve presentation and marketing.'
  },
  {
    id: '8',
    name: 'Classic Burger',
    category: 'Burgers',
    unitsSold: 950,
    revenue: 85500,
    foodCost: 25650,
    contributionMargin: 59850,
    price: 90,
    foodCostPercent: 30,
    popularityIndex: 99,
    profitabilityIndex: 85,
    classification: 'Star',
    recommendation: 'Best seller. Maintain quality and consistency.'
  },
  {
    id: '9',
    name: 'Soup of the Day',
    category: 'Appetizers',
    unitsSold: 185,
    revenue: 6475,
    foodCost: 2590,
    contributionMargin: 3885,
    price: 35,
    foodCostPercent: 40,
    popularityIndex: 35,
    profitabilityIndex: 32,
    classification: 'Dog',
    recommendation: 'Low performer. Consider seasonal rotation.'
  },
  {
    id: '10',
    name: 'Lobster Thermidor',
    category: 'Seafood',
    unitsSold: 95,
    revenue: 38000,
    foodCost: 13300,
    contributionMargin: 24700,
    price: 400,
    foodCostPercent: 35,
    popularityIndex: 18,
    profitabilityIndex: 88,
    classification: 'Puzzle',
    recommendation: 'Premium item. Needs better promotion.'
  },
  {
    id: '11',
    name: 'Pasta Carbonara',
    category: 'Pasta',
    unitsSold: 680,
    revenue: 47600,
    foodCost: 14280,
    contributionMargin: 33320,
    price: 70,
    foodCostPercent: 30,
    popularityIndex: 88,
    profitabilityIndex: 48,
    classification: 'Plowhorse',
    recommendation: 'Consistent seller. Optimize costs.'
  },
  {
    id: '12',
    name: 'Chocolate Lava Cake',
    category: 'Desserts',
    unitsSold: 425,
    revenue: 25500,
    foodCost: 7650,
    contributionMargin: 17850,
    price: 60,
    foodCostPercent: 30,
    popularityIndex: 82,
    profitabilityIndex: 72,
    classification: 'Star',
    recommendation: 'Popular dessert. Consider add-on promotions.'
  }
];

const classificationIcons = {
  'Star': Star,
  'Plowhorse': Target,
  'Puzzle': HelpCircle,
  'Dog': AlertTriangle
};

const classificationColors = {
  'Star': 'from-emerald-500 to-emerald-600',
  'Plowhorse': 'from-blue-500 to-blue-600',
  'Puzzle': 'from-amber-500 to-amber-600',
  'Dog': 'from-red-500 to-red-600'
};

export default function MenuEngineering({ onNavigate }: MenuEngineeringProps) {
  const [viewMode, setViewMode] = useState<'matrix' | 'table' | 'hourly'>('matrix');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedClassification, setSelectedClassification] = useState<string>('all');

  const filteredItems = mockMenuItems.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesClassification = selectedClassification === 'all' || item.classification === selectedClassification;
    return matchesCategory && matchesClassification;
  });

  const stars = filteredItems.filter(i => i.classification === 'Star').length;
  const plowhorses = filteredItems.filter(i => i.classification === 'Plowhorse').length;
  const puzzles = filteredItems.filter(i => i.classification === 'Puzzle').length;
  const dogs = filteredItems.filter(i => i.classification === 'Dog').length;

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
        <div>
          <h2 className="text-xl font-semibold text-[#0F172A]">Menu Engineering Analysis</h2>
          <p className="text-sm text-[#64748B] mt-1">
            Analyze menu items by popularity and profitability
          </p>
        </div>
        <div className="flex items-center gap-3 max-2xl:flex-wrap">
          <div className="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-lg max-2xl:flex-wrap">
            <span className="text-sm text-gray-600">View:</span>
            <button
              onClick={() => setViewMode('matrix')}
              className={`whitespace-nowrap px-3 py-1 rounded text-sm font-medium transition-colors ${
                viewMode === 'matrix'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Grid3x3 className="size-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`whitespace-nowrap px-3 py-1 rounded text-sm font-medium transition-colors ${
                viewMode === 'table'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <BarChart3 className="size-4" />
            </button>
            <button
              onClick={() => setViewMode('hourly')}
              className={`whitespace-nowrap px-3 py-1 rounded text-sm font-medium transition-colors ${
                viewMode === 'hourly'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Clock className="size-4" />
            </button>
          </div>
          <Button variant="outline" size="sm">
            <Download className="size-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Star className="size-5 text-emerald-600" />
            <span className="text-sm text-emerald-700 font-medium">Stars</span>
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-emerald-900">{stars}</div>
          <div className="text-xs text-emerald-700 mt-1">High profit & popularity</div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Target className="size-5 text-blue-600" />
            <span className="text-sm text-blue-700 font-medium">Plowhorses</span>
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-blue-900">{plowhorses}</div>
          <div className="text-xs text-blue-700 mt-1">High popularity only</div>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <HelpCircle className="size-5 text-amber-600" />
            <span className="text-sm text-amber-700 font-medium">Puzzles</span>
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-amber-900">{puzzles}</div>
          <div className="text-xs text-amber-700 mt-1">High profit only</div>
        </div>

        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="size-5 text-red-600" />
            <span className="text-sm text-red-700 font-medium">Dogs</span>
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-red-900">{dogs}</div>
          <div className="text-xs text-red-700 mt-1">Low profit & popularity</div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 max-2xl:flex-wrap">
        <Filter className="size-5 text-gray-400" />
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] text-sm"
        >
          <option value="all">All Categories</option>
          <option value="Main Course">Main Course</option>
          <option value="Appetizers">Appetizers</option>
          <option value="Salads">Salads</option>
          <option value="Pizza">Pizza</option>
          <option value="Pasta">Pasta</option>
          <option value="Burgers">Burgers</option>
          <option value="Seafood">Seafood</option>
          <option value="Desserts">Desserts</option>
        </select>

        <select
          value={selectedClassification}
          onChange={(e) => setSelectedClassification(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B] text-sm"
        >
          <option value="all">All Classifications</option>
          <option value="Star">Stars</option>
          <option value="Plowhorse">Plowhorses</option>
          <option value="Puzzle">Puzzles</option>
          <option value="Dog">Dogs</option>
        </select>
      </div>

      {/* Content */}
      {viewMode === 'matrix' ? (
        <MenuEngineeringMatrix items={filteredItems} />
      ) : viewMode === 'table' ? (
        <MenuEngineeringTable items={filteredItems} />
      ) : (
        <HourlyPerformance />
      )}
    </div>
  );
}

function MenuEngineeringMatrix({ items }: { items: MenuItem[] }) {
  return (
    <div className="space-y-6">
      {/* BCG Matrix */}
      <div className="bg-white rounded-xl border p-4 sm:p-6">
        <h3 className="font-semibold text-gray-900 mb-6">Menu Engineering Matrix</h3>
        <div className="relative w-full aspect-square max-w-3xl mx-auto border-2 border-gray-300">
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-sm font-semibold text-gray-600">
            HIGH PROFITABILITY
          </div>
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-sm font-semibold text-gray-600">
            LOW PROFITABILITY
          </div>
          <div className="absolute -left-32 top-1/2 -translate-y-1/2 -rotate-90 text-sm font-semibold text-gray-600">
            HIGH POPULARITY
          </div>
          <div className="absolute -right-32 top-1/2 -translate-y-1/2 -rotate-90 text-sm font-semibold text-gray-600">
            LOW POPULARITY
          </div>

          {/* Stars */}
          <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-emerald-50 border-r border-b border-gray-300 p-4 overflow-auto">
            <div className="flex items-center gap-2 mb-2">
              <Star className="size-5 text-emerald-600" />
              <span className="font-semibold text-emerald-900">Stars</span>
            </div>
            <div className="space-y-2">
              {items.filter(i => i.classification === 'Star').slice(0, 5).map(item => (
                <div key={item.id} className="text-sm bg-white rounded px-2 py-1 border border-emerald-200">
                  {item.name}
                </div>
              ))}
            </div>
          </div>

          {/* Puzzles */}
          <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-amber-50 border-l border-b border-gray-300 p-4 overflow-auto">
            <div className="flex items-center gap-2 mb-2">
              <HelpCircle className="size-5 text-amber-600" />
              <span className="font-semibold text-amber-900">Puzzles</span>
            </div>
            <div className="space-y-2">
              {items.filter(i => i.classification === 'Puzzle').slice(0, 5).map(item => (
                <div key={item.id} className="text-sm bg-white rounded px-2 py-1 border border-amber-200">
                  {item.name}
                </div>
              ))}
            </div>
          </div>

          {/* Plowhorses */}
          <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-blue-50 border-r border-t border-gray-300 p-4 overflow-auto">
            <div className="flex items-center gap-2 mb-2">
              <Target className="size-5 text-blue-600" />
              <span className="font-semibold text-blue-900">Plowhorses</span>
            </div>
            <div className="space-y-2">
              {items.filter(i => i.classification === 'Plowhorse').slice(0, 5).map(item => (
                <div key={item.id} className="text-sm bg-white rounded px-2 py-1 border border-blue-200">
                  {item.name}
                </div>
              ))}
            </div>
          </div>

          {/* Dogs */}
          <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-red-50 border-l border-t border-gray-300 p-4 overflow-auto">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="size-5 text-red-600" />
              <span className="font-semibold text-red-900">Dogs</span>
            </div>
            <div className="space-y-2">
              {items.filter(i => i.classification === 'Dog').slice(0, 5).map(item => (
                <div key={item.id} className="text-sm bg-white rounded px-2 py-1 border border-red-200">
                  {item.name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {['Star', 'Plowhorse', 'Puzzle', 'Dog'].map((classification) => {
          const classItems = items.filter(i => i.classification === classification);
          const Icon = classificationIcons[classification as keyof typeof classificationIcons];
          
          return (
            <div key={classification} className="bg-white rounded-xl border p-5">
              <div className="flex items-center gap-2 mb-4 max-sm:flex-wrap">
                <Icon className="size-5 text-gray-600" />
                <h3 className="font-semibold text-gray-900">{classification}s</h3>
                <Badge className="bg-gray-100 text-gray-700">{classItems.length}</Badge>
              </div>
              <div className="space-y-3">
                {classItems.slice(0, 3).map(item => (
                  <div key={item.id} className="border-l-4 pl-3" style={{
                    borderColor: classification === 'Star' ? '#10B981' :
                                classification === 'Plowhorse' ? '#3B82F6' :
                                classification === 'Puzzle' ? '#F59E0B' : '#EF4444'
                  }}>
                    <div className="font-medium text-gray-900">{item.name}</div>
                    <div className="text-sm text-gray-600 mt-1">{item.recommendation}</div>
                    <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                      <span>Units: {item.unitsSold}</span>
                      <span>Margin: AED {item.contributionMargin.toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function MenuEngineeringTable({ items }: { items: MenuItem[] }) {
  return (
    <div className="bg-white rounded-xl border overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px]">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">Item</th>
              <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">Category</th>
              <th className="text-center p-4 text-xs font-semibold text-gray-600 uppercase">Classification</th>
              <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">Units Sold</th>
              <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">Revenue</th>
              <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">CM</th>
              <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">Popularity</th>
              <th className="text-right p-4 text-xs font-semibold text-gray-600 uppercase">Profitability</th>
              <th className="text-left p-4 text-xs font-semibold text-gray-600 uppercase">Recommendation</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => {
              const Icon = classificationIcons[item.classification];
              return (
                <tr key={item.id} className="border-b hover:bg-gray-50">
                  <td className="p-4">
                    <div className="font-medium text-gray-900">{item.name}</div>
                    <div className="text-sm text-gray-500">AED {item.price}</div>
                  </td>
                  <td className="p-4 text-sm text-gray-600">{item.category}</td>
                  <td className="p-4">
                    <Badge className={`bg-gradient-to-r ${classificationColors[item.classification]} text-white border-0`}>
                      <Icon className="size-3 mr-1" />
                      {item.classification}
                    </Badge>
                  </td>
                  <td className="p-4 text-right font-medium text-gray-900">{item.unitsSold}</td>
                  <td className="p-4 text-right font-medium text-gray-900">
                    {item.revenue.toLocaleString()}
                  </td>
                  <td className="p-4 text-right font-semibold text-emerald-700">
                    {item.contributionMargin.toLocaleString()}
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-blue-500"
                          style={{ width: `${item.popularityIndex}%` }}
                        />
                      </div>
                      <span className="text-sm text-gray-600">{item.popularityIndex}%</span>
                    </div>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-emerald-500"
                          style={{ width: `${item.profitabilityIndex}%` }}
                        />
                      </div>
                      <span className="text-sm text-gray-600">{item.profitabilityIndex}%</span>
                    </div>
                  </td>
                  <td className="p-4 text-sm text-gray-600 max-w-xs">
                    {item.recommendation}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function HourlyPerformance() {
  const [analysisType, setAnalysisType] = useState<'items' | 'categories'>('items');
  const [selectedItems, setSelectedItems] = useState<string[]>(['all']);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['all']);

  // Session configuration - can be customized per restaurant
  const sessionConfig = {
    firstSessionStart: '8:00 AM',
    lastSessionEnd: '1:00 AM',
    sessions: [
      { name: 'Breakfast', start: '8:00 AM', end: '11:00 AM' },
      { name: 'Lunch', start: '11:00 AM', end: '4:00 PM' },
      { name: 'Dinner', start: '4:00 PM', end: '11:00 PM' },
      { name: 'Late Night', start: '11:00 PM', end: '1:00 AM' }
    ]
  };

  // Available items and categories
  const availableItems = [
    'Classic Burger',
    'Grilled Salmon',
    'Margherita Pizza',
    'Truffle Risotto',
    'Chocolate Lava Cake',
    'Chicken Caesar Salad',
    'Wagyu Beef Tenderloin',
    'Pasta Carbonara',
    'Fish Tacos',
    'Lamb Chops'
  ];

  const availableCategories = [
    'Main Course',
    'Pizza',
    'Desserts',
    'Appetizers',
    'Salads',
    'Burgers',
    'Pasta',
    'Seafood'
  ];

  // Extended hourly data from 8 AM to 1 AM (next day)
  const hourlyItemData = [
    { hour: '8 AM', 'Classic Burger': 12, 'Grilled Salmon': 8, 'Margherita Pizza': 15, 'Truffle Risotto': 5, 'Chocolate Lava Cake': 3, 'Chicken Caesar Salad': 18, 'Wagyu Beef Tenderloin': 2, 'Pasta Carbonara': 10, 'Fish Tacos': 8, 'Lamb Chops': 3 },
    { hour: '9 AM', 'Classic Burger': 25, 'Grilled Salmon': 12, 'Margherita Pizza': 22, 'Truffle Risotto': 8, 'Chocolate Lava Cake': 8, 'Chicken Caesar Salad': 28, 'Wagyu Beef Tenderloin': 4, 'Pasta Carbonara': 18, 'Fish Tacos': 12, 'Lamb Chops': 5 },
    { hour: '10 AM', 'Classic Burger': 42, 'Grilled Salmon': 18, 'Margherita Pizza': 35, 'Truffle Risotto': 12, 'Chocolate Lava Cake': 15, 'Chicken Caesar Salad': 45, 'Wagyu Beef Tenderloin': 6, 'Pasta Carbonara': 28, 'Fish Tacos': 18, 'Lamb Chops': 8 },
    { hour: '11 AM', 'Classic Burger': 65, 'Grilled Salmon': 28, 'Margherita Pizza': 52, 'Truffle Risotto': 22, 'Chocolate Lava Cake': 25, 'Chicken Caesar Salad': 65, 'Wagyu Beef Tenderloin': 10, 'Pasta Carbonara': 42, 'Fish Tacos': 25, 'Lamb Chops': 12 },
    { hour: '12 PM', 'Classic Burger': 95, 'Grilled Salmon': 48, 'Margherita Pizza': 88, 'Truffle Risotto': 38, 'Chocolate Lava Cake': 35, 'Chicken Caesar Salad': 95, 'Wagyu Beef Tenderloin': 18, 'Pasta Carbonara': 72, 'Fish Tacos': 38, 'Lamb Chops': 22 },
    { hour: '1 PM', 'Classic Burger': 125, 'Grilled Salmon': 68, 'Margherita Pizza': 115, 'Truffle Risotto': 52, 'Chocolate Lava Cake': 48, 'Chicken Caesar Salad': 118, 'Wagyu Beef Tenderloin': 28, 'Pasta Carbonara': 95, 'Fish Tacos': 48, 'Lamb Chops': 32 },
    { hour: '2 PM', 'Classic Burger': 98, 'Grilled Salmon': 52, 'Margherita Pizza': 95, 'Truffle Risotto': 42, 'Chocolate Lava Cake': 42, 'Chicken Caesar Salad': 95, 'Wagyu Beef Tenderloin': 22, 'Pasta Carbonara': 78, 'Fish Tacos': 38, 'Lamb Chops': 25 },
    { hour: '3 PM', 'Classic Burger': 55, 'Grilled Salmon': 32, 'Margherita Pizza': 58, 'Truffle Risotto': 25, 'Chocolate Lava Cake': 28, 'Chicken Caesar Salad': 58, 'Wagyu Beef Tenderloin': 12, 'Pasta Carbonara': 45, 'Fish Tacos': 22, 'Lamb Chops': 15 },
    { hour: '4 PM', 'Classic Burger': 38, 'Grilled Salmon': 22, 'Margherita Pizza': 42, 'Truffle Risotto': 18, 'Chocolate Lava Cake': 22, 'Chicken Caesar Salad': 42, 'Wagyu Beef Tenderloin': 8, 'Pasta Carbonara': 32, 'Fish Tacos': 15, 'Lamb Chops': 10 },
    { hour: '5 PM', 'Classic Burger': 48, 'Grilled Salmon': 28, 'Margherita Pizza': 52, 'Truffle Risotto': 22, 'Chocolate Lava Cake': 28, 'Chicken Caesar Salad': 48, 'Wagyu Beef Tenderloin': 10, 'Pasta Carbonara': 38, 'Fish Tacos': 18, 'Lamb Chops': 12 },
    { hour: '6 PM', 'Classic Burger': 88, 'Grilled Salmon': 52, 'Margherita Pizza': 85, 'Truffle Risotto': 42, 'Chocolate Lava Cake': 45, 'Chicken Caesar Salad': 75, 'Wagyu Beef Tenderloin': 18, 'Pasta Carbonara': 68, 'Fish Tacos': 32, 'Lamb Chops': 22 },
    { hour: '7 PM', 'Classic Burger': 118, 'Grilled Salmon': 72, 'Margherita Pizza': 108, 'Truffle Risotto': 58, 'Chocolate Lava Cake': 52, 'Chicken Caesar Salad': 95, 'Wagyu Beef Tenderloin': 28, 'Pasta Carbonara': 88, 'Fish Tacos': 42, 'Lamb Chops': 32 },
    { hour: '8 PM', 'Classic Burger': 135, 'Grilled Salmon': 85, 'Margherita Pizza': 125, 'Truffle Risotto': 68, 'Chocolate Lava Cake': 58, 'Chicken Caesar Salad': 108, 'Wagyu Beef Tenderloin': 35, 'Pasta Carbonara': 98, 'Fish Tacos': 48, 'Lamb Chops': 38 },
    { hour: '9 PM', 'Classic Burger': 98, 'Grilled Salmon': 62, 'Margherita Pizza': 92, 'Truffle Risotto': 48, 'Chocolate Lava Cake': 45, 'Chicken Caesar Salad': 78, 'Wagyu Beef Tenderloin': 25, 'Pasta Carbonara': 72, 'Fish Tacos': 35, 'Lamb Chops': 28 },
    { hour: '10 PM', 'Classic Burger': 65, 'Grilled Salmon': 38, 'Margherita Pizza': 58, 'Truffle Risotto': 32, 'Chocolate Lava Cake': 32, 'Chicken Caesar Salad': 48, 'Wagyu Beef Tenderloin': 15, 'Pasta Carbonara': 45, 'Fish Tacos': 22, 'Lamb Chops': 18 },
    { hour: '11 PM', 'Classic Burger': 42, 'Grilled Salmon': 22, 'Margherita Pizza': 38, 'Truffle Risotto': 18, 'Chocolate Lava Cake': 22, 'Chicken Caesar Salad': 28, 'Wagyu Beef Tenderloin': 8, 'Pasta Carbonara': 28, 'Fish Tacos': 15, 'Lamb Chops': 10 },
    { hour: '12 AM', 'Classic Burger': 28, 'Grilled Salmon': 12, 'Margherita Pizza': 25, 'Truffle Risotto': 10, 'Chocolate Lava Cake': 15, 'Chicken Caesar Salad': 18, 'Wagyu Beef Tenderloin': 5, 'Pasta Carbonara': 18, 'Fish Tacos': 10, 'Lamb Chops': 6 },
    { hour: '1 AM', 'Classic Burger': 15, 'Grilled Salmon': 6, 'Margherita Pizza': 12, 'Truffle Risotto': 5, 'Chocolate Lava Cake': 8, 'Chicken Caesar Salad': 10, 'Wagyu Beef Tenderloin': 2, 'Pasta Carbonara': 10, 'Fish Tacos': 5, 'Lamb Chops': 3 }
  ];

  // Extended hourly data for categories
  const hourlyCategoryData = [
    { hour: '8 AM', 'Main Course': 35, 'Pizza': 20, 'Desserts': 8, 'Appetizers': 12, 'Salads': 22, 'Burgers': 15, 'Pasta': 12, 'Seafood': 10 },
    { hour: '9 AM', 'Main Course': 65, 'Pizza': 35, 'Desserts': 15, 'Appetizers': 18, 'Salads': 35, 'Burgers': 28, 'Pasta': 22, 'Seafood': 18 },
    { hour: '10 AM', 'Main Course': 85, 'Pizza': 45, 'Desserts': 22, 'Appetizers': 25, 'Salads': 52, 'Burgers': 48, 'Pasta': 35, 'Seafood': 28 },
    { hour: '11 AM', 'Main Course': 142, 'Pizza': 78, 'Desserts': 38, 'Appetizers': 42, 'Salads': 82, 'Burgers': 78, 'Pasta': 58, 'Seafood': 48 },
    { hour: '12 PM', 'Main Course': 228, 'Pizza': 125, 'Desserts': 62, 'Appetizers': 68, 'Salads': 128, 'Burgers': 118, 'Pasta': 95, 'Seafood': 78 },
    { hour: '1 PM', 'Main Course': 305, 'Pizza': 168, 'Desserts': 82, 'Appetizers': 88, 'Salads': 165, 'Burgers': 155, 'Pasta': 125, 'Seafood': 105 },
    { hour: '2 PM', 'Main Course': 248, 'Pizza': 138, 'Desserts': 68, 'Appetizers': 72, 'Salads': 132, 'Burgers': 125, 'Pasta': 102, 'Seafood': 85 },
    { hour: '3 PM', 'Main Course': 145, 'Pizza': 82, 'Desserts': 42, 'Appetizers': 45, 'Salads': 78, 'Burgers': 72, 'Pasta': 62, 'Seafood': 52 },
    { hour: '4 PM', 'Main Course': 98, 'Pizza': 58, 'Desserts': 32, 'Appetizers': 32, 'Salads': 55, 'Burgers': 52, 'Pasta': 45, 'Seafood': 38 },
    { hour: '5 PM', 'Main Course': 125, 'Pizza': 72, 'Desserts': 38, 'Appetizers': 38, 'Salads': 68, 'Burgers': 62, 'Pasta': 52, 'Seafood': 45 },
    { hour: '6 PM', 'Main Course': 228, 'Pizza': 128, 'Desserts': 68, 'Appetizers': 65, 'Salads': 102, 'Burgers': 115, 'Pasta': 95, 'Seafood': 82 },
    { hour: '7 PM', 'Main Course': 318, 'Pizza': 178, 'Desserts': 88, 'Appetizers': 85, 'Salads': 135, 'Burgers': 152, 'Pasta': 125, 'Seafood': 108 },
    { hour: '8 PM', 'Main Course': 368, 'Pizza': 205, 'Desserts': 98, 'Appetizers': 95, 'Salads': 155, 'Burgers': 175, 'Pasta': 142, 'Seafood': 125 },
    { hour: '9 PM', 'Main Course': 275, 'Pizza': 152, 'Desserts': 72, 'Appetizers': 68, 'Salads': 115, 'Burgers': 128, 'Pasta': 105, 'Seafood': 92 },
    { hour: '10 PM', 'Main Course': 172, 'Pizza': 98, 'Desserts': 48, 'Appetizers': 45, 'Salads': 72, 'Burgers': 82, 'Pasta': 68, 'Seafood': 58 },
    { hour: '11 PM', 'Main Course': 108, 'Pizza': 62, 'Desserts': 32, 'Appetizers': 28, 'Salads': 45, 'Burgers': 55, 'Pasta': 42, 'Seafood': 35 },
    { hour: '12 AM', 'Main Course': 68, 'Pizza': 38, 'Desserts': 22, 'Appetizers': 18, 'Salads': 28, 'Burgers': 35, 'Pasta': 28, 'Seafood': 22 },
    { hour: '1 AM', 'Main Course': 35, 'Pizza': 18, 'Desserts': 12, 'Appetizers': 10, 'Salads': 15, 'Burgers': 18, 'Pasta': 15, 'Seafood': 12 }
  ];

  // Peak hours analysis
  const peakHours = [
    { time: '7 PM - 8 PM', orders: 408, revenue: 'AED 32,650', trend: '+15%' },
    { time: '8 PM - 9 PM', revenue: 'AED 34,280', orders: 441, trend: '+18%' },
    { time: '1 PM - 2 PM', revenue: 'AED 30,120', orders: 392, trend: '+12%' }
  ];

  const slowHours = [
    { time: '8 AM - 9 AM', revenue: 'AED 8,450', orders: 122, trend: '-8%' },
    { time: '4 PM - 5 PM', revenue: 'AED 9,280', orders: 135, trend: '-5%' },
    { time: '12 AM - 1 AM', revenue: 'AED 7,920', orders: 104, trend: '-12%' }
  ];

  // Heatmap data - items x hours
  const heatmapItems = ['Classic Burger', 'Grilled Salmon', 'Truffle Risotto', 'Margherita Pizza', 'Chocolate Lava Cake'];
  const heatmapHours = ['8AM', '9AM', '10AM', '11AM', '12PM', '1PM', '2PM', '3PM', '4PM', '5PM', '6PM', '7PM', '8PM', '9PM', '10PM', '11PM', '12AM', '1AM'];
  
  const getHeatColor = (value: number) => {
    if (value >= 100) return 'bg-emerald-600';
    if (value >= 75) return 'bg-emerald-500';
    if (value >= 50) return 'bg-amber-500';
    if (value >= 25) return 'bg-orange-500';
    return 'bg-gray-300';
  };

  // Filter data based on selection
  const getFilteredData = () => {
    if (analysisType === 'items') {
      if (selectedItems.includes('all')) {
        return hourlyItemData;
      }
      // Filter to show only selected items
      return hourlyItemData.map(hourData => {
        const filtered: any = { hour: hourData.hour };
        selectedItems.forEach(item => {
          filtered[item] = hourData[item as keyof typeof hourData];
        });
        return filtered;
      });
    } else {
      if (selectedCategories.includes('all')) {
        return hourlyCategoryData;
      }
      // Filter to show only selected categories
      return hourlyCategoryData.map(hourData => {
        const filtered: any = { hour: hourData.hour };
        selectedCategories.forEach(cat => {
          filtered[cat] = hourData[cat as keyof typeof hourData];
        });
        return filtered;
      });
    }
  };

  const filteredData = getFilteredData();

  // Get active items/categories for chart rendering
  const getActiveKeys = () => {
    if (analysisType === 'items') {
      return selectedItems.includes('all') ? availableItems : selectedItems;
    } else {
      return selectedCategories.includes('all') ? availableCategories : selectedCategories;
    }
  };

  const activeKeys = getActiveKeys();

  // Handle multi-select
  const handleItemToggle = (item: string) => {
    if (item === 'all') {
      setSelectedItems(['all']);
    } else {
      const newSelection = selectedItems.filter(i => i !== 'all');
      if (newSelection.includes(item)) {
        const updated = newSelection.filter(i => i !== item);
        setSelectedItems(updated.length === 0 ? ['all'] : updated);
      } else {
        setSelectedItems([...newSelection, item]);
      }
    }
  };

  const handleCategoryToggle = (category: string) => {
    if (category === 'all') {
      setSelectedCategories(['all']);
    } else {
      const newSelection = selectedCategories.filter(c => c !== 'all');
      if (newSelection.includes(category)) {
        const updated = newSelection.filter(c => c !== category);
        setSelectedCategories(updated.length === 0 ? ['all'] : updated);
      } else {
        setSelectedCategories([...newSelection, category]);
      }
    }
  };

  // Color mapping for charts
  const itemColors: { [key: string]: string } = {
    'Classic Burger': '#F59E0B',
    'Grilled Salmon': '#10B981',
    'Margherita Pizza': '#3B82F6',
    'Truffle Risotto': '#8B5CF6',
    'Chocolate Lava Cake': '#EC4899',
    'Chicken Caesar Salad': '#14B8A6',
    'Wagyu Beef Tenderloin': '#EF4444',
    'Pasta Carbonara': '#F97316',
    'Fish Tacos': '#06B6D4',
    'Lamb Chops': '#A855F7'
  };

  const categoryColors: { [key: string]: string } = {
    'Main Course': '#F59E0B',
    'Pizza': '#10B981',
    'Desserts': '#EC4899',
    'Appetizers': '#3B82F6',
    'Salads': '#14B8A6',
    'Burgers': '#EF4444',
    'Pasta': '#F97316',
    'Seafood': '#06B6D4'
  };

  return (
    <div className="space-y-6">
      {/* Session Info Banner */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-semibold text-blue-900">Operating Hours</h4>
            <p className="text-sm text-blue-700 mt-1">
              {sessionConfig.firstSessionStart} - {sessionConfig.lastSessionEnd}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {sessionConfig.sessions.map((session, idx) => (
              <div key={idx} className="bg-white rounded-lg px-3 py-2 border border-blue-200">
                <div className="text-xs font-medium text-gray-900">{session.name}</div>
                <div className="text-xs text-gray-600">{session.start} - {session.end}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Analysis Type Toggle & Selectors */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-lg w-fit max-2xl:flex-wrap">
          <span className="text-sm text-gray-600">Analyze by:</span>
          <button
            onClick={() => setAnalysisType('items')}
            className={`whitespace-nowrap px-4 py-2 rounded text-sm font-medium transition-colors ${
              analysisType === 'items'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Menu Items
          </button>
          <button
            onClick={() => setAnalysisType('categories')}
            className={`whitespace-nowrap px-4 py-2 rounded text-sm font-medium transition-colors ${
              analysisType === 'categories'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Categories
          </button>
        </div>

        {/* Selection Pills */}
        <div className="bg-white rounded-xl border p-4">
          <div className="flex items-center gap-2 mb-3">
            <Filter className="size-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">
              {analysisType === 'items' ? 'Select Menu Items:' : 'Select Categories:'}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {analysisType === 'items' ? (
              <>
                <button
                  onClick={() => handleItemToggle('all')}
                  className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    selectedItems.includes('all')
                      ? 'bg-[#F59E0B] text-dd-navy'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  All Items
                </button>
                {availableItems.map(item => (
                  <button
                    key={item}
                    onClick={() => handleItemToggle(item)}
                    className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      selectedItems.includes(item) && !selectedItems.includes('all')
                        ? 'bg-[#F59E0B] text-dd-navy'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </>
            ) : (
              <>
                <button
                  onClick={() => handleCategoryToggle('all')}
                  className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    selectedCategories.includes('all')
                      ? 'bg-[#F59E0B] text-dd-navy'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  All Categories
                </button>
                {availableCategories.map(category => (
                  <button
                    key={category}
                    onClick={() => handleCategoryToggle(category)}
                    className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      selectedCategories.includes(category) && !selectedCategories.includes('all')
                        ? 'bg-[#F59E0B] text-dd-navy'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Peak & Slow Hours */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border p-5">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <TrendingUp className="size-5 text-emerald-600" />
            Peak Hours
          </h3>
          <div className="space-y-3">
            {peakHours.map((hour, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg border border-emerald-200">
                <div>
                  <div className="font-medium text-gray-900">{hour.time}</div>
                  <div className="text-sm text-gray-600 mt-1">{hour.orders} orders • {hour.revenue}</div>
                </div>
                <Badge className="bg-emerald-100 text-emerald-700 border-0">
                  {hour.trend}
                </Badge>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border p-5">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <TrendingDown className="size-5 text-red-600" />
            Slow Hours
          </h3>
          <div className="space-y-3">
            {slowHours.map((hour, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200">
                <div>
                  <div className="font-medium text-gray-900">{hour.time}</div>
                  <div className="text-sm text-gray-600 mt-1">{hour.orders} orders • {hour.revenue}</div>
                </div>
                <Badge className="bg-red-100 text-red-700 border-0">
                  {hour.trend}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Hourly Trend Chart */}
      <div className="bg-white rounded-xl border p-4 sm:p-6">
        <h3 className="font-semibold text-gray-900 mb-6">
          {analysisType === 'items' ? 'Hourly Sales by Menu Items' : 'Hourly Sales by Categories'}
        </h3>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={filteredData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="hour" stroke="#6B7280" style={{ fontSize: '12px' }} />
            <YAxis stroke="#6B7280" style={{ fontSize: '12px' }} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'white', 
                border: '1px solid #E5E7EB',
                borderRadius: '8px',
                padding: '12px'
              }}
            />
            <Legend />
            {activeKeys.map(key => (
              <Line key={key} type="monotone" dataKey={key} stroke={analysisType === 'items' ? itemColors[key] : categoryColors[key]} strokeWidth={2} dot={{ r: 4 }} />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Hourly Bar Chart */}
      <div className="bg-white rounded-xl border p-4 sm:p-6">
        <h3 className="font-semibold text-gray-900 mb-6">
          Hourly Distribution
        </h3>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={filteredData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="hour" stroke="#6B7280" style={{ fontSize: '12px' }} />
            <YAxis stroke="#6B7280" style={{ fontSize: '12px' }} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'white', 
                border: '1px solid #E5E7EB',
                borderRadius: '8px',
                padding: '12px'
              }}
            />
            <Legend />
            {activeKeys.map(key => (
              <Bar key={key} dataKey={key} fill={analysisType === 'items' ? itemColors[key] : categoryColors[key]} radius={[4, 4, 0, 0]} />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Heatmap */}
      <div className="bg-white rounded-xl border p-4 sm:p-6">
        <h3 className="font-semibold text-gray-900 mb-6">Sales Heatmap - Menu Items by Hour</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="text-left p-2 text-xs font-semibold text-gray-600 uppercase">Item</th>
                {heatmapHours.map((hour) => (
                  <th key={hour} className="text-center p-2 text-xs font-semibold text-gray-600 uppercase">
                    {hour}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {heatmapItems.map((item, itemIdx) => (
                <tr key={item}>
                  <td className="text-left p-2 text-sm font-medium text-gray-900 whitespace-nowrap">
                    {item}
                  </td>
                  {hourlyItemData.map((hourData, hourIdx) => {
                    const value = hourData[item as keyof typeof hourData] as number;
                    return (
                      <td key={hourIdx} className="p-1">
                        <div className={`${getHeatColor(value)} rounded p-2 text-center text-xs font-semibold text-white`}>
                          {value}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-center gap-4 mt-4 text-xs max-2xl:flex-wrap">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-300 rounded"></div>
            <span className="text-gray-600">0-25</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-orange-500 rounded"></div>
            <span className="text-gray-600">26-50</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-amber-500 rounded"></div>
            <span className="text-gray-600">51-75</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-emerald-500 rounded"></div>
            <span className="text-gray-600">76-100</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-emerald-600 rounded"></div>
            <span className="text-gray-600">100+</span>
          </div>
        </div>
      </div>

      {/* Insights */}
      <div className="bg-gradient-to-r from-[#F59E0B] to-amber-600 rounded-xl p-4 sm:p-6 text-white">
        <h3 className="font-semibold text-lg mb-3">Hourly Performance Insights</h3>
        <ul className="space-y-2 text-sm">
          <li className="flex items-start gap-2">
            <span className="text-white/80">•</span>
            <span>Peak dinner hours (7-9 PM) generate 42% of daily revenue</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-white/80">•</span>
            <span>Classic Burger maintains consistent demand throughout the day</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-white/80">•</span>
            <span>Consider happy hour promotions during slow periods (4-5 PM)</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-white/80">•</span>
            <span>Desserts peak at 8 PM - optimize kitchen scheduling</span>
          </li>
        </ul>
      </div>
    </div>
  );
}