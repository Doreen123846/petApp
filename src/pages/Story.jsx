import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Story = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-[#F5EBE0]">
      {/* Navigation */}
      <nav className="flex justify-between items-center px-8 py-4">
        <div className="text-2xl">🐾</div>
        <div className="flex gap-4 items-center">
          {/* Home Button */}
          <Link to="/">
            <button className="px-6 py-2 border-2 border-[#5D4037] text-[#5D4037] rounded-full hover:bg-[#5D4037] hover:text-white transition-colors">
              主页
            </button>
          </Link>
          
          {/* Menu Button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="w-10 h-10 border-2 border-[#5D4037] rounded-full flex items-center justify-center text-[#5D4037] hover:bg-[#5D4037] hover:text-white transition-colors"
          >
            ☰
          </button>
        </div>
      </nav>

      {/* Dropdown Menu */}
      {isMenuOpen && (
        <div className="absolute right-8 top-16 bg-white rounded-2xl shadow-lg p-4 z-10 min-w-[200px]">
          <ul className="space-y-2">
            <li>
              <Link to="/file" className="block px-4 py-2 text-[#5D4037] hover:bg-[#F5EBE0] rounded-lg transition-colors">
                猫狗档案
              </Link>
            </li>
            <li>
              <Link to="/contacts" className="block px-4 py-2 text-[#5D4037] hover:bg-[#F5EBE0] rounded-lg transition-colors">
                联系人
              </Link>
            </li>
            {!isAuthenticated && (
              <li>
                <Link to="/login" className="block px-4 py-2 text-[#5D4037] hover:bg-[#F5EBE0] rounded-lg transition-colors">
                  登录/注册
                </Link>
              </li>
            )}
          </ul>
        </div>
      )}

      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-8 py-16 text-center">
        <h1 className="text-5xl font-bold text-[#5D4037] mb-12" style={{ fontFamily: 'serif' }}>旺汪家园的故事</h1>
        
        {/* Centered Italic Quote */}
        <div className="text-center mb-12">
          <p className="text-3xl font-bold text-[#5D4037] italic">
            “每一个生命的转变 都需要你我共同点亮”
          </p>
        </div>
        
        <div className="text-left space-y-4 mb-12">
          <p className="text-sm text-gray-600 leading-relaxed">
            旺汪家园宠物中心，其前身重庆小动物保护协会自2005年成立以来，始终秉持“尊重生命，关爱动物”的初心，在公益动保的道路上坚定前行。如今，我们已发展成为在重庆九龙坡区与渝北区拥有两处流浪动物收容基地、占地近百亩、常年救助流浪动物超2000只的综合性公益组织。但我们深知，救助仅是开始，真正的改变，在于人心的觉醒与行动的持续。
          </p>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="max-w-6xl mx-auto px-8 py-8">
        <div className="grid md:grid-cols-3 gap-8 justify-items-center">
          {/* Stat 1 - Cat */}
          <div className="relative">
            <img
              src="https://placehold.co/400x500/D7CCC8/5D4037?text=Cat"
              alt="Cat"
              className="w-full h-96 object-cover rounded-3xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-3xl flex flex-col items-center justify-end pb-8">
              <p className="text-6xl font-bold text-white mb-2">400+</p>
              <p className="text-sm text-white">Stray cats in need</p>
            </div>
          </div>

          {/* Stat 2 - Dog */}
          <div className="relative">
            <img
              src="https://placehold.co/400x500/D7CCC8/5D4037?text=Dog"
              alt="Dog"
              className="w-full h-96 object-cover rounded-3xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-3xl flex flex-col items-center justify-end pb-8">
              <p className="text-6xl font-bold text-white mb-2">21+</p>
              <p className="text-sm text-white">Stray dogs rescued</p>
            </div>
          </div>

          {/* Stat 3 - Shelter */}
          <div className="relative md:col-span-1">
            <img
              src="https://placehold.co/400x300/D7CCC8/5D4037?text=Shelter"
              alt="Shelter"
              className="w-full h-96 object-cover rounded-3xl"
            />
          </div>
        </div>
      </section>

      {/* Story Text Section */}
      <section className="max-w-4xl mx-auto px-8 py-12">
        <div className="space-y-6 text-sm text-gray-700 leading-relaxed">
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-2 h-2 bg-[#5D4037] rounded-full mt-2"></div>
            </div>
            <p>
              我们不仅为流浪动物提供遮风避雨的居所，更致力于为它们构建一个有尊严、有希望的未来。“动物救助计划”确保每一只被救助的动物都能获得及时的医疗与温暖的关怀；“流浪动物绝育计划”从源头着手，以科学人道的方式控制流浪动物数量；“拒食伴侣动物”倡导餐桌上的慈悲，推动人与动物的伦理共处；“仁爱教育”则深耕人心，将生命教育的种子播撒进社区与校园。
            </p>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-2 h-2 bg-[#5D4037] rounded-full mt-2"></div>
            </div>
            <p>
              我们坚信，协作方能成就更大善业。我们积极与各级政府、公安机关及治安支队联动，建立起快速响应机制，确保流浪犬只在第一时间得到救助与妥善安置。同时，我们与亚洲动物基金、美国人道对待动物协会、英国动保组织及国内多家公益机构保持着紧密的交流与合作，不断引入国际先进的动物福利理念与实践经验，推动中国动物保护事业的专业化与国际化发展。
            </p>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-2 h-2 bg-[#5D4037] rounded-full mt-2"></div>
            </div>
            <p>
              教育，是根治流浪动物问题的长远之策。我们持续开展各类公众教育活动——从社区讲座到校园工作坊，从线上科普到线下领养日活动——我们致力于提升宠物主人的责任意识，从根源上减少因遗弃造成的悲剧，并逐步改变社会对伴侣动物的观念，推动“领养代替购买”成为社会共识。面向未来，旺汪家园的愿景远不止于救助。我们正努力将自身建设成为一个融合教育推广、理念传播、科学救助与政策倡导于一体的现代化动保平台。我们将探索建立更完善的志愿者培训体系，开发更具影响力的公众参与项目，并推动与学术机构合作，开展动物行为与福利相关研究，让我们的每一步行动都建立在科学与专业的基础之上
            </p>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-2 h-2 bg-[#5D4037] rounded-full mt-2"></div>
            </div>
            <p>
              每一只得到救助的动物，每一个因我们而改变的观念，都是我们前行路上最珍贵的动力。我们诚邀您一同关注、参与、见证这段关乎生命与希望的旅程。因为每一个生命的转变，都需要你我共同点亮。
            </p>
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
        <h2 className="text-4xl font-bold text-[#5D4037] mb-6">为流浪猫狗献爱心</h2>
        <button className="px-12 py-4 bg-[#5D4037] text-white rounded-full hover:bg-[#4E342E] transition-colors text-lg">
          现在捐赠
        </button>
      </section>

      {/* Footer */}
      <footer className="relative mt-16 bg-[#D7CCC8] py-16 px-8">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-3xl mb-8">🐾</div>
          
          <div className="space-y-2 font-semibold text-[#5D4037] mb-12">
            <p><a href="#" className="hover:text-[#4E342E]">旺汪家园的故事</a></p>
            <p><Link to="/file" className="hover:text-[#4E342E]">领养爱宠</Link></p>
            <p><a href="#" className="hover:text-[#4E342E]">活动信息</a></p>
            <p><a href="#" className="hover:text-[#4E342E]">联系方式</a></p>
          </div>

          <div className="text-center">
            <h2 className="text-7xl md:text-9xl font-bold text-[#5D4037] opacity-90" style={{ fontFamily: 'serif' }}>旺汪家园</h2>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Story;