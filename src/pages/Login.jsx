import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [selectedIdentity, setSelectedIdentity] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCityDropdownOpen, setIsCityDropdownOpen] = useState(false);
  const [isDistrictDropdownOpen, setIsDistrictDropdownOpen] = useState(false);
  const [addressData, setAddressData] = useState({
    city: '',
    district: '',
    rescueLocation: ''
  });

  // Test user credentials
  const TEST_USER = {
    email: 'test@wangwang.com',
    password: '123456',
    username: '测试用户',
    role: 'admin'
  };

  // Cities and districts data
  const cities = [
    { id: 1, name: '北京市', districts: ['东城区', '西城区', '朝阳区', '丰台区', '石景山区', '海淀区', '门头沟区', '房山区', '通州区', '顺义区', '昌平区', '大兴区', '怀柔区', '平谷区', '密云区', '延庆区'] },
    { id: 2, name: '上海市', districts: ['黄浦区', '徐汇区', '长宁区', '静安区', '普陀区', '虹口区', '杨浦区', '闵行区', '宝山区', '嘉定区', '浦东新区', '金山区', '松江区', '青浦区', '奉贤区', '崇明区'] },
    { id: 3, name: '天津市', districts: ['和平区', '河东区', '河西区', '南开区', '河北区', '红桥区', '东丽区', '西青区', '津南区', '北辰区', '武清区', '宝坻区', '滨海新区', '宁河区', '静海区', '蓟州区'] },
    { id: 4, name: '重庆市', districts: ['万州区', '涪陵区', '渝中区', '大渡口区', '江北区', '沙坪坝区', '九龙坡区', '南岸区', '北碚区', '綦江区', '大足区', '渝北区', '巴南区', '黔江区', '长寿区', '江津区', '合川区', '永川区', '南川区', '璧山区', '铜梁区', '潼南区', '荣昌区', '开州区', '梁平区', '武隆区'] },
    { id: 5, name: '河北省', districts: ['石家庄市', '唐山市', '秦皇岛市', '邯郸市', '邢台市', '保定市', '张家口市', '承德市', '沧州市', '廊坊市', '衡水市'] },
    { id: 6, name: '山西省', districts: ['太原市', '大同市', '阳泉市', '长治市', '晋城市', '朔州市', '晋中市', '运城市', '忻州市', '临汾市', '吕梁市'] },
    { id: 7, name: '辽宁省', districts: ['沈阳市', '大连市', '鞍山市', '抚顺市', '本溪市', '丹东市', '锦州市', '营口市', '阜新市', '辽阳市', '盘锦市', '铁岭市', '朝阳市', '葫芦岛市'] },
    { id: 8, name: '吉林省', districts: ['长春市', '吉林市', '四平市', '辽源市', '通化市', '白山市', '松原市', '白城市', '延边朝鲜族自治州'] },
    { id: 9, name: '黑龙江省', districts: ['哈尔滨市', '齐齐哈尔市', '鸡西市', '鹤岗市', '双鸭山市', '大庆市', '伊春市', '佳木斯市', '七台河市', '牡丹江市', '黑河市', '绥化市', '大兴安岭地区'] },
    { id: 10, name: '江苏省', districts: ['南京市', '无锡市', '徐州市', '常州市', '苏州市', '南通市', '连云港市', '淮安市', '盐城市', '扬州市', '镇江市', '泰州市', '宿迁市'] },
    { id: 11, name: '浙江省', districts: ['杭州市', '宁波市', '温州市', '嘉兴市', '湖州市', '绍兴市', '金华市', '衢州市', '舟山市', '台州市', '丽水市'] },
    { id: 12, name: '安徽省', districts: ['合肥市', '芜湖市', '蚌埠市', '淮南市', '马鞍山市', '淮北市', '铜陵市', '安庆市', '黄山市', '滁州市', '阜阳市', '宿州市', '六安市', '亳州市', '池州市', '宣城市'] },
    { id: 13, name: '福建省', districts: ['福州市', '厦门市', '莆田市', '三明市', '泉州市', '漳州市', '南平市', '龙岩市', '宁德市'] },
    { id: 14, name: '江西省', districts: ['南昌市', '景德镇市', '萍乡市', '九江市', '新余市', '鹰潭市', '赣州市', '吉安市', '宜春市', '抚州市', '上饶市'] },
    { id: 15, name: '山东省', districts: ['济南市', '青岛市', '淄博市', '枣庄市', '东营市', '烟台市', '潍坊市', '济宁市', '泰安市', '威海市', '日照市', '临沂市', '德州市', '聊城市', '滨州市', '菏泽市'] },
    { id: 16, name: '河南省', districts: ['郑州市', '开封市', '洛阳市', '平顶山市', '安阳市', '鹤壁市', '新乡市', '焦作市', '濮阳市', '许昌市', '漯河市', '三门峡市', '南阳市', '商丘市', '信阳市', '周口市', '驻马店市'] },
    { id: 17, name: '湖北省', districts: ['武汉市', '黄石市', '十堰市', '宜昌市', '襄阳市', '鄂州市', '荆门市', '孝感市', '荆州市', '黄冈市', '咸宁市', '随州市', '恩施土家族苗族自治州'] },
    { id: 18, name: '湖南省', districts: ['长沙市', '株洲市', '湘潭市', '衡阳市', '邵阳市', '岳阳市', '常德市', '张家界市', '益阳市', '郴州市', '永州市', '怀化市', '娄底市', '湘西土家族苗族自治州'] },
    { id: 19, name: '广东省', districts: ['广州市', '韶关市', '深圳市', '珠海市', '汕头市', '佛山市', '江门市', '湛江市', '茂名市', '肇庆市', '惠州市', '梅州市', '汕尾市', '河源市', '阳江市', '清远市', '东莞市', '中山市', '潮州市', '揭阳市', '云浮市'] },
    { id: 20, name: '广西壮族自治区', districts: ['南宁市', '柳州市', '桂林市', '梧州市', '北海市', '防城港市', '钦州市', '贵港市', '玉林市', '百色市', '贺州市', '河池市', '来宾市', '崇左市'] },
    { id: 21, name: '海南省', districts: ['海口市', '三亚市', '三沙市', '儋州市', '五指山市', '琼海市', '文昌市', '万宁市', '东方市'] },
    { id: 22, name: '四川省', districts: ['成都市', '自贡市', '攀枝花市', '泸州市', '德阳市', '绵阳市', '广元市', '遂宁市', '内江市', '乐山市', '南充市', '眉山市', '宜宾市', '广安市', '达州市', '雅安市', '巴中市', '资阳市', '阿坝藏族羌族自治州', '甘孜藏族自治州', '凉山彝族自治州'] },
    { id: 23, name: '贵州省', districts: ['贵阳市', '六盘水市', '遵义市', '安顺市', '毕节市', '铜仁市', '黔西南布依族苗族自治州', '黔东南苗族侗族自治州', '黔南布依族苗族自治州'] },
    { id: 24, name: '云南省', districts: ['昆明市', '曲靖市', '玉溪市', '保山市', '昭通市', '丽江市', '普洱市', '临沧市', '楚雄彝族自治州', '红河哈尼族彝族自治州', '文山壮族苗族自治州', '西双版纳傣族自治州', '大理白族自治州', '德宏傣族景颇族自治州', '怒江傈僳族自治州', '迪庆藏族自治州'] },
    { id: 25, name: '西藏自治区', districts: ['拉萨市', '日喀则市', '昌都市', '林芝市', '山南市', '那曲市', '阿里地区'] },
    { id: 26, name: '陕西省', districts: ['西安市', '铜川市', '宝鸡市', '咸阳市', '渭南市', '延安市', '汉中市', '榆林市', '安康市', '商洛市'] },
    { id: 27, name: '甘肃省', districts: ['兰州市', '嘉峪关市', '金昌市', '白银市', '天水市', '武威市', '张掖市', '平凉市', '酒泉市', '庆阳市', '定西市', '陇南市', '临夏回族自治州', '甘南藏族自治州'] },
    { id: 28, name: '青海省', districts: ['西宁市', '海东市', '海北藏族自治州', '黄南藏族自治州', '海南藏族自治州', '果洛藏族自治州', '玉树藏族自治州', '海西蒙古族藏族自治州'] },
    { id: 29, name: '宁夏回族自治区', districts: ['银川市', '石嘴山市', '吴忠市', '固原市', '中卫市'] },
    { id: 30, name: '新疆维吾尔自治区', districts: ['乌鲁木齐市', '克拉玛依市', '吐鲁番市', '哈密市', '昌吉回族自治州', '博尔塔拉蒙古自治州', '巴音郭楞蒙古自治州', '阿克苏地区', '克孜勒苏柯尔克孜自治州', '喀什地区', '和田地区', '伊犁哈萨克自治州', '塔城地区', '阿勒泰地区'] },
    { id: 31, name: '内蒙古自治区', districts: ['呼和浩特市', '包头市', '乌海市', '赤峰市', '通辽市', '鄂尔多斯市', '呼伦贝尔市', '巴彦淖尔市', '乌兰察布市', '兴安盟', '锡林郭勒盟', '阿拉善盟'] },
    { id: 32, name: '香港特别行政区', districts: ['中西区', '湾仔区', '东区', '南区', '油尖旺区', '深水埗区', '九龙城区', '黄大仙区', '观塘区', '荃湾区', '屯门区', '元朗区', '北区', '大埔区', '西贡区', '沙田区', '葵青区', '离岛区'] },
    { id: 33, name: '澳门特别行政区', districts: ['花地玛堂区', '圣安多尼堂区', '大堂区', '望德堂区', '风顺堂区', '嘉模堂区', '圣方济各堂区', '路氹填海区'] },
    { id: 34, name: '台湾省', districts: ['台北市', '新北市', '桃园市', '台中市', '台南市', '高雄市', '基隆市', '新竹市', '嘉义市'] },
  ];

  const selectedCityData = cities.find(city => city.name === addressData.city);
  const availableDistricts = selectedCityData ? selectedCityData.districts : [];

  const handleCitySelect = (cityName) => {
    setAddressData(prev => ({
      ...prev,
      city: cityName,
      district: '' // Reset district when city changes
    }));
    setIsCityDropdownOpen(false);
  };

  const handleDistrictSelect = (districtName) => {
    setAddressData(prev => ({
      ...prev,
      district: districtName
    }));
    setIsDistrictDropdownOpen(false);
  };

  // Form validation handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    if (isLoginMode) {
      // Login validation
      const email = formData.get('email');
      const password = formData.get('password');
      
      if (!email || !email.trim()) {
        alert('请输入邮箱');
        return;
      }
      const phone = formData.get('phone');
      if (!phone || !phone.trim()) {
        alert('请输入手机号码');
        return;
      }
      if (!password || !password.trim()) {
        alert('请输入密码');
        return;
      }
      
      // Check if it's the test user
      if (email === TEST_USER.email && password === TEST_USER.password) {
        const userData = {
          email: TEST_USER.email,
          username: TEST_USER.username,
          role: TEST_USER.role
        };
        login(userData);
        alert('测试用户登录成功！');
        navigate('/');
        return;
      }
      
      // Send login request to backend
      try {
        const response = await fetch('http://localhost:3000/api/users/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: email,
            password: password,
            phone: phone
          })
        });

        if (!response.ok) {
          const errorData = await response.json();
          alert(errorData.message || '登录失败，请检查邮箱和密码');
          return;
        }

        const data = await response.json();
        console.log('Login response:', data);
        
        // Store token in localStorage
        if (data.token) {
          localStorage.setItem('token', data.token);
        }
        
        // Store user data and login
        // Handle different response structures
        const userData = {
          email: data.email || data.user?.email || email,
          username: data.username || data.user?.username || data.user?.name || data.name,
          role: data.role || data.user?.role || 'normal'
        };
        
        console.log('User data to store:', userData);
        login(userData);
        alert('登录成功！');
        navigate('/');
      } catch (error) {
        console.error('Login error:', error);
        alert('网络错误，请稍后重试');
      }
    } else {
      // Registration validation
      const username = formData.get('username');
      const email = formData.get('email');
      const password = formData.get('password');
      const confirmPassword = formData.get('confirmPassword');
      const phone = formData.get('phone');
      const rescueLocation = formData.get('rescueLocation');
      
      if (!username || !username.trim()) {
        alert('请输入用户名');
        return;
      }
      if (!email || !email.trim()) {
        alert('请输入邮箱');
        return;
      }
      if (!phone || !phone.trim()) {
        alert('请输入手机号码');
        return;
      }
      if (!password || !password.trim()) {
        alert('请输入密码');
        return;
      }
      if (!confirmPassword || !confirmPassword.trim()) {
        alert('请确认输入密码');
        return;
      }
      if (password !== confirmPassword) {
        alert('两次输入的密码不一致');
        return;
      }
      // Check if identity is selected
      if (!selectedIdentity) {
        alert('请选择注册身份');
        return;
      }
      // Check if address is required for manager or volunteer
      if (selectedIdentity === 'admin' || selectedIdentity === 'volunteer') {
        if (!addressData.city || !addressData.city.trim()) {
          alert('请选择城市');
          return;
        }
        if (!addressData.district || !addressData.district.trim()) {
          alert('请选择区');
          return;
        }
        if (!rescueLocation || !rescueLocation.trim()) {
          alert('请输入具体位置');
          return;
        }
      }
      
      // Send registration request to backend
      try {
        const response = await fetch('http://localhost:3000/api/users/register', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            username: username.trim(),
            password: password,
            email: email.trim(),
            phone: phone ? phone.trim() : '',
            address: (selectedIdentity === 'admin' || selectedIdentity === 'volunteer') 
              ? {
                  city: addressData.city.trim(),
                  district: addressData.district.trim(),
                  rescueLocation: rescueLocation.trim()
                }
              : null,
            role: selectedIdentity
          })
        });

        if (!response.ok) {
          const errorData = await response.json();
          alert(errorData.message || '注册失败，请检查输入信息');
          return;
        }

        const data = await response.json();
        
        alert('注册成功！请登录');
        setIsLoginMode(true); // Switch to login mode
      } catch (error) {
        console.error('Registration error:', error);
        alert('网络错误，请稍后重试');
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#F5EBE0]">
      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 flex justify-between items-center px-8 py-4 z-10">
        <div className="text-2xl text-white">🐾</div>
        <div className="flex gap-4 items-center relative">
          <Link to="/">
            <button className="px-6 py-2 border-2 border-white text-white rounded-full hover:bg-white hover:text-[#5D4037] transition-colors">
              主页
            </button>
          </Link>
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="w-10 h-10 border-2 border-white rounded-full flex items-center justify-center text-white hover:bg-white hover:text-[#5D4037] transition-colors"
          >
            ☰
          </button>
          {isMenuOpen && (
            <div className="absolute right-0 top-14 bg-white rounded-2xl shadow-lg p-4 min-w-[200px]">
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
                <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                  <button className="w-full px-4 py-2 text-[#5D4037] hover:bg-[#F5EBE0] rounded-lg transition-colors text-left">
                    登录/注册
                  </button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section with Background Image */}
      <section className="relative h-64 bg-cover bg-center" style={{ backgroundImage: 'url(https://placehold.co/1920x400/D7CCC8/5D4037?text=Cat+Image)' }}>
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-transparent"></div>
        <div className="relative h-full flex items-center px-8 max-w-6xl mx-auto">
          <h1 className="text-6xl font-bold text-white" style={{ fontFamily: 'serif' }}>登录注册界面</h1>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-8 py-16">
        {isLoginMode ? (
          // Login Mode - Centered single card
          <div className="max-w-xl mx-auto">
            <div>
              <h2 className="text-2xl font-bold text-[#5D4037] mb-8">
                请输入个人信息验证
              </h2>

              {/* Test User Info */}
              <div className="mb-6 p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
                <p className="text-sm font-semibold text-blue-800 mb-2">👤 测试用户信息：</p>
                <p className="text-sm text-blue-700">邮箱：<span className="font-mono font-bold">test@wangwang.com</span></p>
                <p className="text-sm text-blue-700">密码：<span className="font-mono font-bold">123456</span></p>
              </div>

              <p className="text-sm text-gray-600 mb-6">请输入注册时的邮箱：</p>

              <form className="space-y-6" onSubmit={handleSubmit}>
                {/* Email and Phone */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">邮箱</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="johnanderson@gmail..."
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-[#5D4037]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">手机号码</label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="+86 177 6580 4988"
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-[#5D4037]"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm text-gray-600 mb-2">输入密码</label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      placeholder=""
                      className="w-full px-4 py-3 pr-12 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-[#5D4037]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#5D4037]"
                    >
                      {showPassword ? (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>

                {/* Buttons */}
                <div className="space-y-4 pt-4">
                  <button
                    type="submit"
                    className="w-full px-8 py-4 bg-[#5D4037] text-white rounded-full hover:bg-[#4E342E] transition-colors"
                  >
                    登录
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsLoginMode(!isLoginMode)}
                    className="w-full px-8 py-4 bg-[#5D4037] text-white rounded-full hover:bg-[#4E342E] transition-colors"
                  >
                    还没有账号先注册
                  </button>
                </div>
              </form>
            </div>
          </div>
        ) : (
          // Registration Mode - Two column layout
          <div className="grid md:grid-cols-2 gap-12">
          {/* Left Column - Identity Selection */}
          <div>
            <h2 className="text-2xl font-bold text-[#5D4037] mb-8">
              {isLoginMode ? '上次注册身份为:' : '请选择注册身份:'}
            </h2>

            {/* Option 1 - Manager */}
            <div className="mb-8">
              <button
                onClick={() => setSelectedIdentity('admin')}
                className={`w-full px-8 py-4 rounded-full border-2 transition-colors ${
                  selectedIdentity === 'admin'
                    ? 'bg-[#5D4037] text-white border-[#5D4037]'
                    : 'bg-white text-[#5D4037] border-[#5D4037] hover:bg-[#5D4037] hover:text-white'
                }`}
              >
                请选择我是管理员
              </button>
            </div>

            {/* Option 2 - Volunteer */}
            <div className="mb-8">
              <button
                onClick={() => setSelectedIdentity('volunteer')}
                className={`w-full px-8 py-4 rounded-full border-2 transition-colors ${
                  selectedIdentity === 'volunteer'
                    ? 'bg-[#5D4037] text-white border-[#5D4037]'
                    : 'bg-white text-[#5D4037] border-[#5D4037] hover:bg-[#5D4037] hover:text-white'
                }`}
              >
                请选择我是志愿者
              </button>
            </div>

            {/* Option 3 - normal */}
            <div>
              <button
                onClick={() => setSelectedIdentity('normal')}
                className={`w-full px-8 py-4 rounded-full border-2 transition-colors ${
                  selectedIdentity === 'normal'
                    ? 'bg-[#5D4037] text-white border-[#5D4037]'
                    : 'bg-white text-[#5D4037] border-[#5D4037] hover:bg-[#5D4037] hover:text-white'
                }`}
              >
                请选择我是游客
              </button>
            </div>
          </div>

          {/* Right Column - Login/Registration Form */}
          <div>
            <h2 className="text-2xl font-bold text-[#5D4037] mb-8">
              {isLoginMode ? '请输入个人信息验证' : '请输入个人信息'}
            </h2>

            {isLoginMode && (
              <p className="text-sm text-gray-600 mb-6">请输入注册时的邮箱：</p>
            )}

            <form className="space-y-6" onSubmit={handleSubmit}>
              {/* Username - only show in registration mode */}
              {!isLoginMode && (
                <div>
                  <label className="block text-sm text-gray-600 mb-2">用户名</label>
                  <input
                    type="text"
                    name="username"
                    placeholder="请输入用户名"
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-[#5D4037]"
                  />
                </div>
              )}

              {/* Email and Phone */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-600 mb-2">
                    {isLoginMode ? '邮箱' : '邮箱'}
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="johnanderson@gmail..."
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-[#5D4037]"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-2">手机号码</label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+86 177 6580 4988"
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-[#5D4037]"
                  />
                </div>
              </div>

              {/* Address - only show in registration mode and for admin/volunteer */}
              {!isLoginMode && (selectedIdentity === 'admin' || selectedIdentity === 'volunteer') && (
                <>
                  {/* City and District */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-600 mb-2">城市</label>
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => setIsCityDropdownOpen(!isCityDropdownOpen)}
                          className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-[#5D4037] flex items-center justify-between"
                        >
                          <span className={addressData.city ? 'text-black text-sm' : 'text-gray-400 text-sm'}>
                            {addressData.city || '城市'}
                          </span>
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                        {isCityDropdownOpen && (
                          <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                            {cities.map((city) => (
                              <div
                                key={city.id}
                                onClick={() => handleCitySelect(city.name)}
                                className="px-4 py-2 hover:bg-[#F5EBE0] cursor-pointer text-sm"
                              >
                                {city.name}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm text-gray-600 mb-2">区</label>
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => setIsDistrictDropdownOpen(!isDistrictDropdownOpen)}
                          disabled={!addressData.city}
                          className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-[#5D4037] flex items-center justify-between disabled:bg-gray-100 disabled:cursor-not-allowed"
                        >
                          <span className={addressData.district ? 'text-black text-sm' : 'text-gray-400 text-sm'}>
                            {addressData.district || '区'}
                          </span>
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                        {isDistrictDropdownOpen && addressData.city && (
                          <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                            {availableDistricts.map((district, index) => (
                              <div
                                key={index}
                                onClick={() => handleDistrictSelect(district)}
                                className="px-4 py-2 hover:bg-[#F5EBE0] cursor-pointer text-sm"
                              >
                                {district}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Specific Location */}
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">具体位置</label>
                    <input
                      type="text"
                      name="rescueLocation"
                      placeholder="具体位置"
                      value={addressData.rescueLocation}
                      onChange={(e) => setAddressData(prev => ({ ...prev, rescueLocation: e.target.value }))}
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-[#5D4037]"
                    />
                  </div>
                </>
              )}

              {/* Password */}
              <div>
                <label className="block text-sm text-gray-600 mb-2">
                  {isLoginMode ? '输入密码' : '设置密码'}
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder=""
                    className="w-full px-4 py-3 pr-12 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-[#5D4037]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#5D4037]"
                  >
                    {showPassword ? (
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* Confirm Password - only show in registration mode */}
              {!isLoginMode && (
                <div>
                  <label className="block text-sm text-gray-600 mb-2">确认输入密码</label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      placeholder=""
                      className="w-full px-4 py-3 pr-12 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-[#5D4037]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#5D4037]"
                    >
                      {showConfirmPassword ? (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* Buttons */}
              <div className="space-y-4 pt-4">
                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-[#5D4037] text-white rounded-full hover:bg-[#4E342E] transition-colors"
                >
                  {isLoginMode ? '登录' : '注册账号'}
                </button>
                <button
                  type="button"
                  onClick={() => setIsLoginMode(!isLoginMode)}
                  className="w-full px-8 py-4 bg-[#5D4037] text-white rounded-full hover:bg-[#4E342E] transition-colors"
                >
                  {isLoginMode ? '还没有账号先注册' : '已有账号直接登录'}
                </button>
              </div>
            </form>
          </div>
          </div>
        )}
      </div>

      {/* Donation Section */}
      <section className="px-8 py-16 text-center">
        <div className="flex justify-center gap-2 mb-4">
          <span className="text-2xl">🐾</span>
          <span className="text-2xl">🐾</span>
          <span className="text-2xl">🐾</span>
        </div>
        <h2 className="text-4xl font-bold text-[#5D4037] mb-6">为流浪动物献出爱心</h2>
        <button className="px-12 py-4 bg-[#5D4037] text-white rounded-full hover:bg-[#4E342E] transition-colors text-lg">
          现在捐赠
        </button>
      </section>

      {/* Footer */}
      <footer className="relative mt-16 bg-cover bg-center min-h-[400px]" style={{ backgroundImage: 'url(https://placehold.co/1920x600/4E342E/FFFFFF?text=Footer+Background)' }}>
        <div className="bg-gradient-to-t from-black/70 to-black/40 text-white py-16 px-8 min-h-[400px] flex flex-col items-center justify-between">
          <div className="text-center pt-8">
            <div className="text-4xl mb-4">🐾</div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-36 text-center md:text-left mb-24">
            <div>
              <ul className="space-y-2 font-semibold">
                <li><a href="#" className="hover:text-gray-300">旺汪家园的故事</a></li>
                <li><a href="#" className="hover:text-gray-300">领养爱宠</a></li>
                <li><a href="#" className="hover:text-gray-300">活动信息</a></li>
                <li><a href="#" className="hover:text-gray-300">联系方式</a></li>
              </ul>
            </div>
            <div>
              <ul className="space-y-2 font-semibold">
                <li><a href="#" className="hover:text-gray-300">职位</a></li>
                <li><a href="#" className="hover:text-gray-300">博客</a></li>
                <li><a href="#" className="hover:text-gray-300">公众号</a></li>
              </ul>
            </div>
          </div>

          {/* Large Footer Title */}
          <div className="text-center pb-8">
            <h2 className="text-6xl md:text-8xl font-bold opacity-90" style={{ fontFamily: 'serif' }}>旺汪家园</h2>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Login;