import React, { useState, useEffect } from 'react';
import { Users, Baby, Heart, Table, ChevronDown, ChevronUp } from 'lucide-react';
// import Header from './components/Header';
import Footer from './components/Footer';
// import { Banner } from './components/Banner';
// import bannerImage from './bannerImage.png'; // Зургийг импортлов

interface SizeData {
  us: number;
  uk: number;
  ru: number;
  cn: number;
  kr: number;
  jp: number;
}

interface SizesData {
  [key: string]: { [size: string]: SizeData };
}

const sizes: SizesData = {
  men: {
    '38': { us: 6, uk: 5, ru: 37, cn: 240, kr: 245, jp: 24 },
    '39': { us: 6.5, uk: 5.5, ru: 38, cn: 245, kr: 250, jp: 24.5 },
    '40': { us: 7, uk: 6, ru: 39, cn: 250, kr: 255, jp: 25 },
    '41': { us: 8, uk: 7, ru: 40, cn: 255, kr: 260, jp: 26 },
    '42': { us: 8.5, uk: 7.5, ru: 41, cn: 260, kr: 265, jp: 26.5 },
    '43': { us: 9.5, uk: 8.5, ru: 42, cn: 265, kr: 270, jp: 27.5 },
    '44': { us: 10, uk: 9, ru: 43, cn: 270, kr: 275, jp: 28 },
    '45': { us: 11, uk: 10, ru: 44, cn: 280, kr: 280, jp: 29 },
    '46': { us: 12, uk: 11, ru: 45, cn: 285, kr: 285, jp: 30 },
    '47': { us: 13, uk: 12, ru: 46, cn: 290, kr: 290, jp: 31 }
  },
  women: {
    '35': { us: 5, uk: 3, ru: 34, cn: 220, kr: 225, jp: 22 },
    '36': { us: 6, uk: 4, ru: 35, cn: 230, kr: 230, jp: 23 },
    '37': { us: 7, uk: 5, ru: 36, cn: 235, kr: 235, jp: 24 },
    '38': { us: 8, uk: 6, ru: 37, cn: 240, kr: 240, jp: 25 },
    '39': { us: 9, uk: 7, ru: 38, cn: 245, kr: 245, jp: 26 },
    '40': { us: 10, uk: 8, ru: 39, cn: 250, kr: 250, jp: 27 },
    '41': { us: 11, uk: 9, ru: 40, cn: 255, kr: 255, jp: 28 },
    '42': { us: 12, uk: 10, ru: 41, cn: 260, kr: 260, jp: 29 }
  },
  kids: {
    '25': { us: 8, uk: 7.5, ru: 25, cn: 160, kr: 160, jp: 16 },
    '26': { us: 9, uk: 8.5, ru: 26, cn: 170, kr: 170, jp: 17 },
    '27': { us: 10, uk: 9.5, ru: 27, cn: 175, kr: 175, jp: 17.5 },
    '28': { us: 11, uk: 10.5, ru: 28, cn: 180, kr: 180, jp: 18 },
    '29': { us: 12, uk: 11.5, ru: 29, cn: 185, kr: 185, jp: 18.5 },
    '30': { us: 13, uk: 12.5, ru: 30, cn: 190, kr: 190, jp: 19 },
    '31': { us: 1, uk: 13.5, ru: 31, cn: 195, kr: 195, jp: 19.5 },
    '32': { us: 2, uk: 1.5, ru: 32, cn: 200, kr: 200, jp: 20 },
    '33': { us: 3, uk: 2.5, ru: 33, cn: 210, kr: 210, jp: 21 },
    '34': { us: 4, uk: 3.5, ru: 34, cn: 215, kr: 215, jp: 21.5 }
  }
};

type Category = 'men' | 'women' | 'kids';

interface TabInfo {
  id: Category;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const tabs: TabInfo[] = [
  { id: 'men', label: 'Эрэгтэй', icon: Users },
  { id: 'women', label: 'Эмэгтэй', icon: Heart },
  { id: 'kids', label: 'Хүүхэд', icon: Baby }
];

function App() {
  const [activeTab, setActiveTab] = useState<Category>('men');
  const [inputValue, setInputValue] = useState('');
  const [convertedSize, setConvertedSize] = useState<SizeData | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showChart, setShowChart] = useState(false);

  useEffect(() => {
    if (inputValue && sizes[activeTab][inputValue]) {
      setIsAnimating(true);
      setTimeout(() => {
        setConvertedSize(sizes[activeTab][inputValue]);
        setIsAnimating(false);
      }, 200);
    } else {
      setConvertedSize(null);
    }
  }, [inputValue, activeTab]);

  const handleTabChange = (tab: Category) => {
    setActiveTab(tab);
    setInputValue('');
    setConvertedSize(null);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* <Header /> */}
      {/* <Banner /> */}
      {/* Banner */}
      <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-600 text-white py-3 px-4 shadow-lg">
        <div className="max-w-4xl mx-auto">
          <a 
            href="https://burzai-zar.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 hover:opacity-90 transition-opacity duration-300"
          >
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <Heart className="w-4 h-4" />
              </div>
              <span className="font-semibold text-lg">Burzai-Zar.com</span>
            </div>
            {/* <img src={bannerImage} alt="Тайлбар" width={300} height={300} /> */}
            <span className="hidden sm:inline text-sm opacity-90">
              • Эмэгтэйчүүдийн хамгийн сайхан гутал, хувцас •
            </span>
          </a>
        </div>
      </div>



      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-white/20 shadow-lg">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Гутлын размер хүснэгт
            </h1>
            <p className="text-gray-600 text-sm md:text-base">
              Олон улсын стандартаар хэмжээ хөрвүүлэх
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Navigation Tabs */}
        <div className="bg-white/60 backdrop-blur-md rounded-2xl p-2 mb-8 shadow-lg border border-white/20">
          <nav className="flex flex-col sm:flex-row gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`flex items-center justify-center gap-3 px-6 py-4 rounded-xl font-medium transition-all duration-300 transform ${
                    activeTab === tab.id
                      ? tab.id === 'women' 
                        ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg scale-105'
                        : 'bg-blue-600 text-white shadow-lg scale-105'
                      : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600 hover:scale-102'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-base">{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Input Section */}
        <div className={`backdrop-blur-md rounded-2xl p-8 mb-8 shadow-xl border border-white/20 ${
          activeTab === 'women' 
            ? 'bg-gradient-to-br from-pink-50/70 to-purple-50/70' 
            : 'bg-white/70'
        }`}>
          <div className="text-center">
            <label className="block text-lg font-semibold text-gray-800 mb-4">
              Хэмжээгээ оруулна уу
            </label>
            <input
              type="number"
              value={inputValue}
              onChange={handleInputChange}
              placeholder={activeTab === 'men' ? 'Жишээ нь: 42' : activeTab === 'women' ? 'Жишээ нь: 38' : 'Жишээ нь: 28'}
              min="1"
              step="0.5"
              className={`w-full max-w-xs mx-auto px-6 py-4 text-xl text-center border-2 border-gray-300 rounded-xl transition-all duration-300 bg-white/80 backdrop-blur-sm ${
                activeTab === 'women'
                  ? 'focus:border-pink-500 focus:ring-4 focus:ring-pink-200'
                  : 'focus:border-blue-500 focus:ring-4 focus:ring-blue-200'
              }`}
            />
          </div>
        </div>

        
        {/* Results Table */}
        {convertedSize && (
          <div className={`backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/20 transition-all duration-500 ${
            isAnimating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
          } ${
            activeTab === 'women' 
              ? 'bg-gradient-to-br from-pink-50/70 to-purple-50/70' 
              : 'bg-white/70'
          }`}>
            <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">
              Хөрвүүлсэн хэмжээ
            </h3>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className={`text-white ${
                    activeTab === 'women'
                      ? 'bg-gradient-to-r from-pink-500 to-purple-500'
                      : 'bg-gradient-to-r from-blue-600 to-indigo-600'
                  }`}>
                    <th className="px-4 py-3 text-left text-sm font-semibold rounded-tl-lg">Монгол/Европ</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold">АНУ</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold">Их Британи</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold">Орос</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold">Хятад</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold">Солонгос</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold rounded-tr-lg">Япон</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className={`bg-white/80 transition-colors duration-200 ${
                    activeTab === 'women'
                      ? 'hover:bg-pink-50/80'
                      : 'hover:bg-blue-50/80'
                  }`}>
                    <td className={`px-4 py-4 font-bold text-lg ${
                      activeTab === 'women' ? 'text-pink-600' : 'text-blue-600'
                    }`}>{inputValue}</td>
                    <td className="px-4 py-4 text-center font-medium">{convertedSize.us}</td>
                    <td className="px-4 py-4 text-center font-medium">{convertedSize.uk}</td>
                    <td className="px-4 py-4 text-center font-medium">{convertedSize.ru}</td>
                    <td className="px-4 py-4 text-center font-medium">{convertedSize.cn}</td>
                    <td className="px-4 py-4 text-center font-medium">{convertedSize.kr}</td>
                    <td className="px-4 py-4 text-center font-medium">{convertedSize.jp}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {inputValue && !convertedSize && (
          <div className="bg-red-50/70 backdrop-blur-md border border-red-200 rounded-2xl p-6 shadow-lg">
            <p className="text-red-700 text-center font-medium">
              Хэмжээ олдсонгүй. Өөр хэмжээ оруулна уу.
            </p>
          </div>
        )}

        {/* Available Sizes Info */}
        <div className="mt-8 bg-white/50 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/20">
          <h4 className="text-lg font-semibold text-gray-800 mb-4 text-center">
            Боломжтой хэмжээнүүд
          </h4>
          <div className="flex flex-wrap justify-center gap-2">
            {Object.keys(sizes[activeTab]).map((size) => (
              <span
                key={size}
                onClick={() => setInputValue(size)}
                className={`px-3 py-2 rounded-lg text-sm font-medium cursor-pointer transition-all duration-200 hover:scale-105 ${
                  activeTab === 'women'
                    ? 'bg-pink-100 hover:bg-pink-200 text-pink-800'
                    : 'bg-blue-100 hover:bg-blue-200 text-blue-800'
                }`}
              >
                {size}
              </span>
            ))}
          </div>
          
        </div>
        {/* Size Conversion Chart Toggle */}
        <div className="mt-8 bg-white/50 backdrop-blur-md rounded-2xl shadow-lg border border-white/20 overflow-hidden">
          <button
            onClick={() => setShowChart(!showChart)}
            className={`w-full p-6 flex items-center justify-center gap-3 transition-all duration-300 ${
              activeTab === 'women'
                ? 'hover:bg-pink-50/50'
                : 'hover:bg-blue-50/50'
            }`}
          >
            <Table className={`w-6 h-6 ${
              activeTab === 'women' ? 'text-pink-600' : 'text-blue-600'
            }`} />
            <span className="text-lg font-semibold text-gray-800">
              Олон улсын гутлын размер хөрвүүлэгч хүснэгт
            </span>
            {showChart ? (
              <ChevronUp className={`w-5 h-5 ${
                activeTab === 'women' ? 'text-pink-600' : 'text-blue-600'
              }`} />
            ) : (
              <ChevronDown className={`w-5 h-5 ${
                activeTab === 'women' ? 'text-pink-600' : 'text-blue-600'
              }`} />
            )}
          </button>
          
          {showChart && (
            <div className="p-6 pt-0 space-y-8 animate-in slide-in-from-top duration-300">
              {/* Men's Chart */}
              <div>
                <h4 className="text-lg font-bold text-blue-800 mb-4 flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Эрэгтэй гутлын хэмжээ
                </h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                        <th className="px-3 py-2 text-left rounded-tl-lg">Монгол/Европ</th>
                        <th className="px-3 py-2 text-center">АНУ</th>
                        <th className="px-3 py-2 text-center">Их Британи</th>
                        <th className="px-3 py-2 text-center">Орос</th>
                        <th className="px-3 py-2 text-center">Хятад</th>
                        <th className="px-3 py-2 text-center">Солонгос</th>
                        <th className="px-3 py-2 text-center rounded-tr-lg">Япон</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Object.entries(sizes.men).map(([eu, conversions], index) => (
                        <tr key={eu} className={`${
                          index % 2 === 0 ? 'bg-blue-50/50' : 'bg-white/50'
                        } hover:bg-blue-100/50 transition-colors duration-200`}>
                          <td className="px-3 py-2 font-semibold text-blue-700">{eu}</td>
                          <td className="px-3 py-2 text-center">{conversions.us}</td>
                          <td className="px-3 py-2 text-center">{conversions.uk}</td>
                          <td className="px-3 py-2 text-center">{conversions.ru}</td>
                          <td className="px-3 py-2 text-center">{conversions.cn}</td>
                          <td className="px-3 py-2 text-center">{conversions.kr}</td>
                          <td className="px-3 py-2 text-center">{conversions.jp}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Women's Chart */}
              <div>
                <h4 className="text-lg font-bold text-pink-800 mb-4 flex items-center gap-2">
                  <Heart className="w-5 h-5" />
                  Эмэгтэй гутлын хэмжээ
                </h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-gradient-to-r from-pink-500 to-purple-500 text-white">
                        <th className="px-3 py-2 text-left rounded-tl-lg">Монгол/Европ</th>
                        <th className="px-3 py-2 text-center">АНУ</th>
                        <th className="px-3 py-2 text-center">Их Британи</th>
                        <th className="px-3 py-2 text-center">Орос</th>
                        <th className="px-3 py-2 text-center">Хятад</th>
                        <th className="px-3 py-2 text-center">Солонгос</th>
                        <th className="px-3 py-2 text-center rounded-tr-lg">Япон</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Object.entries(sizes.women).map(([eu, conversions], index) => (
                        <tr key={eu} className={`${
                          index % 2 === 0 ? 'bg-pink-50/50' : 'bg-white/50'
                        } hover:bg-pink-100/50 transition-colors duration-200`}>
                          <td className="px-3 py-2 font-semibold text-pink-700">{eu}</td>
                          <td className="px-3 py-2 text-center">{conversions.us}</td>
                          <td className="px-3 py-2 text-center">{conversions.uk}</td>
                          <td className="px-3 py-2 text-center">{conversions.ru}</td>
                          <td className="px-3 py-2 text-center">{conversions.cn}</td>
                          <td className="px-3 py-2 text-center">{conversions.kr}</td>
                          <td className="px-3 py-2 text-center">{conversions.jp}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Kids Chart */}
              <div>
                <h4 className="text-lg font-bold text-blue-800 mb-4 flex items-center gap-2">
                  <Baby className="w-5 h-5" />
                  Хүүхдийн гутлын хэмжээ
                </h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                        <th className="px-3 py-2 text-left rounded-tl-lg">Монгол/Европ</th>
                        <th className="px-3 py-2 text-center">АНУ</th>
                        <th className="px-3 py-2 text-center">Их Британи</th>
                        <th className="px-3 py-2 text-center">Орос</th>
                        <th className="px-3 py-2 text-center">Хятад</th>
                        <th className="px-3 py-2 text-center">Солонгос</th>
                        <th className="px-3 py-2 text-center rounded-tr-lg">Япон</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Object.entries(sizes.kids).map(([eu, conversions], index) => (
                        <tr key={eu} className={`${
                          index % 2 === 0 ? 'bg-blue-50/50' : 'bg-white/50'
                        } hover:bg-blue-100/50 transition-colors duration-200`}>
                          <td className="px-3 py-2 font-semibold text-blue-700">{eu}</td>
                          <td className="px-3 py-2 text-center">{conversions.us}</td>
                          <td className="px-3 py-2 text-center">{conversions.uk}</td>
                          <td className="px-3 py-2 text-center">{conversions.ru}</td>
                          <td className="px-3 py-2 text-center">{conversions.cn}</td>
                          <td className="px-3 py-2 text-center">{conversions.kr}</td>
                          <td className="px-3 py-2 text-center">{conversions.jp}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;