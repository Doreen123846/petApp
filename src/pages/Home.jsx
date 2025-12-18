import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Home = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isAuthenticated, logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    alert('已登出');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#F5EBE0]">
      {/* Navigation */}
      <nav className="flex justify-between items-center px-8 py-4">
        <div className="text-2xl">🐾</div>
        <div className="flex gap-4 items-center relative">
          {isAuthenticated ? (
            <>
              <span className="text-[#5D4037] font-medium">欢迎, {user?.email || user?.username}</span>
              <button 
                onClick={handleLogout}
                className="px-6 py-2 border-2 border-[#5D4037] text-[#5D4037] rounded-full hover:bg-[#5D4037] hover:text-white transition-colors"
              >
                登出
              </button>
            </>
          ) : (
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
                <Link to="/story" onClick={() => setIsMenuOpen(false)}>
                  <button className="w-full px-4 py-2 text-[#5D4037] hover:bg-[#F5EBE0] rounded-lg transition-colors text-left">
                    旺汪家园的故事
                  </button>
                </Link>
                <Link to="/file" onClick={() => setIsMenuOpen(false)}>
                  <button className="w-full px-4 py-2 text-[#5D4037] hover:bg-[#F5EBE0] rounded-lg transition-colors text-left">
                    猫狗档案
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
      <section className="flex flex-col md:flex-row items-center justify-between gap-20 px-8 py-16 max-w-6xl mx-auto">
        {/* Illustration */}
        <div className="relative flex-shrink-0">
          <div className="absolute -top-8 -left-8 text-red-400 text-3xl">♥</div>
          <div className="absolute -top-4 -right-8 text-orange-300 text-2xl">🐾</div>
          <div className="absolute bottom-12 -left-6 text-red-400 text-2xl">♥</div>
          <div className="absolute -bottom-4 right-12 text-red-400 text-3xl">♥</div>
          <img
            src="https://placehold.co/400x400/F5EBE0/5D4037?text=Dog+Cat"
            alt="Dog and Cat Illustration"
            className="w-96 h-96 object-contain"
          />
          <div className="absolute -bottom-6 -right-6 text-orange-300 text-2xl">🐾</div>
        </div>

        {/* Title */}
        <div className="text-center md:text-right flex-shrink-0">
          <h1 className="text-8xl font-bold text-[#5D4037] mb-4 tracking-wide">旺汪家园</h1>
          <p className="text-2xl text-gray-600 mb-8">Wang Wang Family</p>
          <Link to="/story">
            <button className="px-8 py-3 bg-[#5D4037] text-white rounded-full hover:bg-[#4E342E] transition-colors border-2 border-[#5D4037]">
              关于旺旺家园
            </button>
          </Link>
        </div>
      </section>

      {/* About Section */}
      <section className="flex flex-col md:flex-row items-center justify-between gap-20 px-8 py-16 max-w-6xl mx-auto">
        <img
          src="https://placehold.co/500x600/D7CCC8/5D4037?text=Person+with+Dog"
          alt="Person with Dog"
          className="w-[500px] h-[600px] object-cover rounded-3xl shadow-lg flex-shrink-0"
        />
        <div className="text-center md:text-left flex-shrink-0">
          <h2 className="text-5xl font-bold text-[#5D4037] mb-6">旺汪家园:</h2>
          <p className="text-2xl text-gray-700 mb-8">为大爱宠人士提供平台</p>
          <Link to="/story">
            <button className="px-8 py-3 bg-[#5D4037] text-white rounded-full hover:bg-[#4E342E] transition-colors">
              关于我们
            </button>
          </Link>
        </div>
      </section>

      {/* Pet Listing Section */}
      <section className="px-8 py-16 max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-3xl font-bold text-[#5D4037]">寻找您的爱宠</h2>
          <Link to="/file">
            <button className="px-6 py-2 border-2 border-[#5D4037] text-[#5D4037] rounded-full hover:bg-[#5D4037] hover:text-white transition-colors">
              查看所有宠物信息
            </button>
          </Link>
        </div>

        <div className="flex flex-col gap-16">
          {/* Pet Card 1 */}
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="bg-white rounded-3xl overflow-hidden shadow-lg flex-shrink-0 cursor-pointer hover:shadow-xl transition-shadow">
              <div className="relative">
                <img
                  src="https://placehold.co/640x500/D7CCC8/5D4037?text=Cute+Dog"
                  alt="豆豆"
                  className="w-[640px] h-[480px] object-cover"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="px-4 py-1 bg-white rounded-full text-sm">金毛</span>
                  <span className="px-4 py-1 bg-white rounded-full text-sm">3 岁</span>
                  <span className="px-4 py-1 bg-white rounded-full text-sm">母狗</span>
                </div>
              </div>
            </div>
            <div className="flex-1">
              <div className="mb-6">
                <h3 className="text-3xl font-bold text-[#5D4037] mb-4">豆豆</h3>
                <div className="flex gap-4 text-gray-500">
                  <span>🤍 点赞</span>
                  <span>分享</span>
                  <span>收藏</span>
                </div>
              </div>
              <div className="flex gap-4">
                <button className="px-8 py-3 bg-[#5D4037] text-white rounded-full hover:bg-[#4E342E] transition-colors">
                  领养信息
                </button>
                <button className="px-8 py-3 border-2 border-[#5D4037] text-[#5D4037] rounded-full hover:bg-[#5D4037] hover:text-white transition-colors">
                  了解详情
                </button>
              </div>
            </div>
          </div>

          {/* Pet Card 2 */}
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="bg-white rounded-3xl overflow-hidden shadow-lg flex-shrink-0 md:order-2 cursor-pointer hover:shadow-xl transition-shadow">
              <div className="relative">
                <img
                  src="https://placehold.co/640x500/D7CCC8/5D4037?text=Cute+Cat"
                  alt="米米"
                  className="w-[640px] h-[480px] object-cover"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="px-4 py-1 bg-white rounded-full text-sm">橘猫</span>
                  <span className="px-4 py-1 bg-white rounded-full text-sm">2 岁</span>
                  <span className="px-4 py-1 bg-white rounded-full text-sm">母猫</span>
                </div>
              </div>
            </div>
            <div className="flex-1 md:text-right">
              <div className="mb-6">
                <h3 className="text-3xl font-bold text-[#5D4037] mb-4">米米</h3>
                <div className="flex gap-4 text-gray-500 md:justify-end">
                  <span>🤍 点赞</span>
                  <span>分享</span>
                  <span>收藏</span>
                </div>
              </div>
              <div className="flex gap-4 md:justify-end">
                <button className="px-8 py-3 bg-[#5D4037] text-white rounded-full hover:bg-[#4E342E] transition-colors">
                  领养信息
                </button>
                <button className="px-8 py-3 border-2 border-[#5D4037] text-[#5D4037] rounded-full hover:bg-[#5D4037] hover:text-white transition-colors">
                  了解详情
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Donation Section */}
      <section className="px-8 py-16 text-center">
        <div className="flex justify-center gap-2 mb-4">
          <span className="text-2xl">🐾</span>
          <span className="text-2xl">🐾</span>
          <span className="text-2xl">🐾</span>
        </div>
        <h2 className="text-6xl font-bold text-[#5D4037] mb-6">为流浪猫狗献爱心</h2>
        <button className="px-12 py-4 bg-[#5D4037] text-white rounded-full hover:bg-[#4E342E] transition-colors text-lg">
          现在捐赠
        </button>
      </section>

      {/* Footer */}
      <footer className="relative mt-16 bg-cover bg-center min-h-screen" style={{ backgroundImage: 'url(https://placehold.co/1920x1080/4E342E/FFFFFF?text=Footer+Background)' }}>
        <div className="bg-gradient-to-t from-black/70 to-black/40 text-white py-16 px-8 min-h-screen flex flex-col items-center justify-between">
          <div className="text-center pt-8">
            <div className="text-8xl mb-4">🐾</div>
          </div>
          
          <div className="text-center space-y-3 text-lg font-bold">
            <p className="hover:text-gray-300 cursor-pointer">旺汪家园的故事</p>
            <p className="hover:text-gray-300 cursor-pointer">猫狗档案库</p>
            <p className="hover:text-gray-300 cursor-pointer">活动信息</p>
            <p className="hover:text-gray-300 cursor-pointer">联系方式</p>
            <p className="hover:text-gray-300 cursor-pointer">为基地献爱心</p>
            <p className="hover:text-gray-300 cursor-pointer">成为志愿者</p>
          </div>

          {/* Large Footer Title */}
          <div className="text-center pb-8 mt-16">
            <h2 className="text-7xl md:text-9xl font-bold opacity-90" style={{ fontFamily: 'serif' }}>旺汪家园</h2>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;