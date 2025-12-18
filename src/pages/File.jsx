import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const File = () => {
  const { user, isAuthenticated } = useAuth();
  const [selectedType, setSelectedType] = useState('全部');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const itemsPerPage = 6;

  // Sample pet data
  const pets = [
    { id: 1, name: 'Buddy', image: 'https://placehold.co/300x350/D7CCC8/5D4037?text=Dog', type: '狗', age: '3岁', gender: '公' },
    { id: 2, name: 'Milo', image: 'https://placehold.co/300x350/D7CCC8/5D4037?text=Cat', type: '猫', age: '2岁', gender: '公' },
    { id: 3, name: 'Oliver', image: 'https://placehold.co/300x350/D7CCC8/5D4037?text=Dog', type: '狗', age: '5岁', gender: '公' },
    { id: 4, name: 'Daisy', image: 'https://placehold.co/300x350/D7CCC8/5D4037?text=Dog', type: '狗', age: '4岁', gender: '母' },
    { id: 5, name: 'Max', image: 'https://placehold.co/300x350/D7CCC8/5D4037?text=Dog', type: '狗', age: '6岁', gender: '公' },
    { id: 6, name: 'Bella', image: 'https://placehold.co/300x350/D7CCC8/5D4037?text=Dog', type: '狗', age: '2岁', gender: '母' },
    { id: 7, name: 'Rocky', image: 'https://placehold.co/300x350/D7CCC8/5D4037?text=Cat', type: '猫', age: '3岁', gender: '公' },
    { id: 8, name: 'Simba', image: 'https://placehold.co/300x350/D7CCC8/5D4037?text=Dog', type: '狗', age: '1岁', gender: '公' },
    { id: 9, name: 'Willow', image: 'https://placehold.co/300x350/D7CCC8/5D4037?text=Dog', type: '狗', age: '4岁', gender: '母' },
    { id: 10, name: 'Cleo', image: 'https://placehold.co/300x350/D7CCC8/5D4037?text=Cat', type: '猫', age: '2岁', gender: '母' },
  ];

  const filteredPets = pets.filter(pet => {
    const matchesType = selectedType === '全部' || pet.type === selectedType;
    const matchesSearch = pet.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  // Pagination
  const totalPages = Math.ceil(filteredPets.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentPets = filteredPets.slice(startIndex, endIndex);

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  return (
    <div className="min-h-screen bg-[#F5EBE0]">
      {/* Navigation */}
      <nav className="flex justify-between items-center px-8 py-4">
        <div className="text-2xl">🐾</div>
        <div className="flex gap-4 items-center relative">
          {!isAuthenticated && (
            <Link to="/login">
              <button className="px-6 py-2 border-2 border-[#5D4037] text-[#5D4037] rounded-full hover:bg-[#5D4037] hover:text-white transition-colors">
                登录/注册
              </button>
            </Link>
          )}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="w-10 h-10 border-2 border-[#5D4037] rounded-full flex items-center justify-center text-[#5D4037] hover:bg-[#5D4037] hover:text-white transition-colors"
          >
            ☰
          </button>
          {isMenuOpen && (
            <div className="absolute right-0 top-14 bg-white rounded-2xl shadow-lg p-4 min-w-[200px] z-20">
              <div className="flex flex-col gap-3">
                <Link to="/" onClick={() => setIsMenuOpen(false)}>
                  <button className="w-full px-4 py-2 text-[#5D4037] hover:bg-[#F5EBE0] rounded-lg transition-colors text-left">
                    主页
                  </button>
                </Link>
                <Link to="/story" onClick={() => setIsMenuOpen(false)}>
                  <button className="w-full px-4 py-2 text-[#5D4037] hover:bg-[#F5EBE0] rounded-lg transition-colors text-left">
                    旺汪家园的故事
                  </button>
                </Link>
                <Link to="/contacts" onClick={() => setIsMenuOpen(false)}>
                  <button className="w-full px-4 py-2 text-[#5D4037] hover:bg-[#F5EBE0] rounded-lg transition-colors text-left">
                    联系人
                  </button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-64 bg-cover bg-center" style={{ backgroundImage: 'url(https://placehold.co/1920x400/D7CCC8/5D4037?text=Cat+Image)' }}>
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-transparent"></div>
        <div className="relative h-full flex items-center px-8 max-w-6xl mx-auto">
          <h1 className="text-6xl font-bold text-white" style={{ fontFamily: 'serif' }}>猫狗档案</h1>
        </div>
      </section>

      {/* Filter Section */}
      <div className="max-w-6xl mx-auto px-8 py-8">
        <div className="flex gap-4 items-center">
          <button
            onClick={() => setSelectedType('全部')}
            className={`px-6 py-2 rounded-full transition-colors ${
              selectedType === '全部'
                ? 'bg-[#5D4037] text-white'
                : 'bg-white text-[#5D4037] border-2 border-[#5D4037] hover:bg-[#5D4037] hover:text-white'
            }`}
          >
            全部
          </button>
          <button
            onClick={() => setSelectedType('狗')}
            className={`px-6 py-2 rounded-full transition-colors ${
              selectedType === '狗'
                ? 'bg-[#5D4037] text-white'
                : 'bg-white text-[#5D4037] border-2 border-[#5D4037] hover:bg-[#5D4037] hover:text-white'
            }`}
          >
            狗狗
          </button>
          <button
            onClick={() => setSelectedType('猫')}
            className={`px-6 py-2 rounded-full transition-colors ${
              selectedType === '猫'
                ? 'bg-[#5D4037] text-white'
                : 'bg-white text-[#5D4037] border-2 border-[#5D4037] hover:bg-[#5D4037] hover:text-white'
            }`}
          >
            猫猫
          </button>
          
          {/* Search Bar */}
          <div className="flex-1 max-w-md relative">
            <input
              type="text"
              placeholder="搜索宠物名字..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 pr-10 bg-white border-2 border-gray-300 rounded-full focus:outline-none focus:border-[#5D4037]"
            />
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
          </div>

          {/* Add Animal Button - Only show for admin and volunteer */}
          {user && (user.role === 'admin' || user.role === 'volunteer') && (
            <Link to="/addpet">
              <button className="px-6 py-2 bg-[#5D4037] text-white rounded-full hover:bg-[#4E342E] transition-colors">
                添加动物
              </button>
            </Link>
          )}

          <div className="ml-auto flex gap-3 items-center">
            {/* Previous Page Button */}
            <button 
              onClick={handlePrevPage}
              disabled={currentPage === 1}
              className="p-2 text-gray-600 hover:text-[#5D4037] disabled:opacity-30 disabled:cursor-not-allowed"
              title="前一页"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>
            
            {/* Page Number */}
            <span className="text-sm font-semibold text-[#5D4037] min-w-[60px] text-center">
              {currentPage} / {totalPages}
            </span>
            
            {/* Next Page Button */}
            <button 
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className="p-2 text-gray-600 hover:text-[#5D4037] disabled:opacity-30 disabled:cursor-not-allowed"
              title="后一页"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Pet Grid */}
      <div className="max-w-6xl mx-auto px-8 pb-16">
        <div className="grid md:grid-cols-2 gap-8">
          {currentPets.map((pet) => (
            <div key={pet.id} className="bg-white rounded-3xl overflow-hidden shadow-lg cursor-pointer hover:shadow-xl transition-shadow">
              <div className="relative">
                <img
                  src={pet.image}
                  alt={pet.name}
                  className="w-full h-96 object-cover"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="px-4 py-1 bg-white rounded-full text-sm">{pet.type}</span>
                  <span className="px-4 py-1 bg-white rounded-full text-sm">{pet.age}</span>
                  <span className="px-4 py-1 bg-white rounded-full text-sm">{pet.gender === '公' ? '公' : '母'}</span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-bold text-[#5D4037]">{pet.name}</h3>
                  <div className="flex gap-4">
                    <button className="px-6 py-2 bg-[#5D4037] text-white rounded-full hover:bg-[#4E342E] transition-colors text-sm">
                      领养信息
                    </button>
                    <button className="px-6 py-2 border-2 border-[#5D4037] text-[#5D4037] rounded-full hover:bg-[#5D4037] hover:text-white transition-colors text-sm">
                      了解详情
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Donation Section */}
      <section className="px-8 py-16 text-center">
        <div className="flex justify-center gap-2 mb-4">
          <span className="text-2xl">🐾</span>
          <span className="text-2xl">🐾</span>
          <span className="text-2xl">🐾</span>
        </div>
        <h2 className="text-4xl font-bold text-[#5D4037] mb-6">为流浪猫狗献爱心</h2>
        <button className="px-12 py-4 bg-[#5D4037] text-white rounded-full hover:bg-[#4E342E] transition-colors text-lg">
          现在捐赠
        </button>
      </section>

      {/* Footer */}
      <footer className="relative mt-16 bg-[#D7CCC8] py-16 px-8">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-3xl mb-8">🐾</div>
          
          <div className="mb-12">
            <ul className="space-y-2 font-semibold text-[#5D4037]">
              <li><a href="#" className="hover:text-[#4E342E]">旺汪家园的故事</a></li>
              <li><a href="#" className="hover:text-[#4E342E]">领养爱宠</a></li>
              <li><a href="#" className="hover:text-[#4E342E]">活动信息</a></li>
              <li><a href="#" className="hover:text-[#4E342E]">联系方式</a></li>
            </ul>
          </div>

          <div className="text-center">
            <h2 className="text-7xl md:text-9xl font-bold text-[#5D4037] opacity-90" style={{ fontFamily: 'serif' }}>旺汪家园</h2>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default File;