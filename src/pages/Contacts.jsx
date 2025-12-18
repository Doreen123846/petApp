import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Contacts = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedContact, setSelectedContact] = useState(null);
  const [isCityDropdownOpen, setIsCityDropdownOpen] = useState(false);
  const [isDistrictDropdownOpen, setIsDistrictDropdownOpen] = useState(false);
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);
  const [contacts, setContacts] = useState([]);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editRoleDropdownOpen, setEditRoleDropdownOpen] = useState(false);
  const [editCityDropdownOpen, setEditCityDropdownOpen] = useState(false);
  const [editDistrictDropdownOpen, setEditDistrictDropdownOpen] = useState(false);
  const [editContactData, setEditContactData] = useState({
    role: '',
    username: '',
    email: '',
    phone: '',
    city: '',
    district: '',
    rescueLocation: ''
  });
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    phone: '',
    city: '',
    district: '',
    rescueLocation: '',
    role: ''
  });
  const itemsPerPage = 4;

  // Role options with display name and backend value
  const roleOptions = [
    { label: '志愿者', value: 'volunteer' },
    { label: '领养人', value: 'adopter' },
    { label: '救助人', value: 'rescuer' },
    { label: '工作人员', value: 'staff' }
  ];

  // Function to get Chinese label from English role value
  const getRoleLabel = (roleValue) => {
    const role = roleOptions.find(r => r.value === roleValue);
    return role ? role.label : roleValue;
  };

  // Fetch contacts from backend on component mount
  React.useEffect(() => {
    const fetchContacts = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('http://localhost:3000/api/contacts', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (response.ok) {
          const data = await response.json();
          setContacts(data);
        } else {
          console.error('Failed to fetch contacts');
        }
      } catch (error) {
        console.error('Error fetching contacts:', error);
      }
    };
    
    fetchContacts();
  }, []);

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

  const selectedCityData = cities.find(city => city.name === formData.city);
  const availableDistricts = selectedCityData ? selectedCityData.districts : [];

  // Calculate pagination
  const totalPages = Math.ceil(contacts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentContacts = contacts.slice(startIndex, endIndex);

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCitySelect = (cityName) => {
    setFormData(prev => ({
      ...prev,
      city: cityName,
      district: '' // Reset district when city changes
    }));
    setIsCityDropdownOpen(false);
  };

  const handleDistrictSelect = (districtName) => {
    setFormData(prev => ({
      ...prev,
      district: districtName
    }));
    setIsDistrictDropdownOpen(false);
  };

  const handleRoleSelect = (role) => {
    setFormData(prev => ({
      ...prev,
      role: role.value // Store the English value for backend
    }));
    setIsRoleDropdownOpen(false);
  };

  // Edit mode handlers
  const handleEditRoleSelect = (role) => {
    setEditContactData(prev => ({
      ...prev,
      role: role.value
    }));
    setEditRoleDropdownOpen(false);
  };

  const handleEditCitySelect = (cityName) => {
    setEditContactData(prev => ({
      ...prev,
      city: cityName,
      district: '' // Reset district when city changes
    }));
    setEditCityDropdownOpen(false);
  };

  const handleEditDistrictSelect = (districtName) => {
    setEditContactData(prev => ({
      ...prev,
      district: districtName
    }));
    setEditDistrictDropdownOpen(false);
  };

  const handleEditInputChange = (e) => {
    const { name, value } = e.target;
    setEditContactData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleUpdateClick = async () => {
    if (!isEditMode) {
      // Enter edit mode - populate edit data
      setEditContactData({
        role: selectedContact.role || '',
        username: selectedContact.username || '',
        email: selectedContact.email || '',
        phone: selectedContact.phone || '',
        city: selectedContact.address?.city || '',
        district: selectedContact.address?.district || '',
        rescueLocation: selectedContact.address?.rescueLocation || ''
      });
      setIsEditMode(true);
    } else {
      // Confirm changes - send update to backend
      try {
        const token = localStorage.getItem('token');
        
        // Prepare updated contact data
        const updatedContactData = {
          username: editContactData.username.trim(),
          email: editContactData.email.trim(),
          phone: editContactData.phone.trim(),
          role: editContactData.role.trim(),
          address: {
            city: editContactData.city.trim(),
            district: editContactData.district.trim(),
            rescueLocation: editContactData.rescueLocation.trim()
          }
        };
        
        console.log('=== Update Contact Debug ===');
        console.log('Contact ID:', selectedContact._id);
        console.log('Updated Data:', updatedContactData);
        console.log('===========================');
        
        const response = await fetch(`http://localhost:3000/api/contacts/${selectedContact._id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(updatedContactData)
        });
        
        if (!response.ok) {
          const errorData = await response.json();
          console.error('Update error:', errorData);
          alert(errorData.message || '更新失败，请检查输入信息');
          return;
        }
        
        const data = await response.json();
        console.log('Contact updated successfully:', data);
        alert('更新成功！');
        
        // Update the selected contact with new data
        setSelectedContact({
          ...selectedContact,
          username: editContactData.username,
          email: editContactData.email,
          phone: editContactData.phone,
          role: editContactData.role,
          address: {
            city: editContactData.city,
            district: editContactData.district,
            rescueLocation: editContactData.rescueLocation
          }
        });
        
        // Refresh contacts list
        const fetchResponse = await fetch('http://localhost:3000/api/contacts', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (fetchResponse.ok) {
          const contactsData = await fetchResponse.json();
          setContacts(contactsData);
        }
        
        setIsEditMode(false);
        
      } catch (error) {
        console.error('Error updating contact:', error);
        alert('网络错误，请稍后重试');
      }
    }
  };

  const editSelectedCityData = cities.find(city => city.name === editContactData.city);
  const editAvailableDistricts = editSelectedCityData ? editSelectedCityData.districts : [];

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate all required fields
    if (!formData.username || formData.username.trim() === '') {
      alert('请输入用户名');
      return;
    }
    
    if (!formData.email || formData.email.trim() === '') {
      alert('请输入邮箱');
      return;
    }
    
    if (!formData.phone || formData.phone.trim() === '') {
      alert('请输入手机号');
      return;
    }
    
    if (!formData.role || formData.role.trim() === '') {
      alert('请选择身份');
      return;
    }
    
    if (!formData.city || formData.city.trim() === '') {
      alert('请选择城市');
      return;
    }
    
    if (!formData.district || formData.district.trim() === '') {
      alert('请选择区');
      return;
    }
    
    if (!formData.rescueLocation || formData.rescueLocation.trim() === '') {
      alert('请输入具体位置');
      return;
    }
    
    try {
      // Get token from localStorage
      const token = localStorage.getItem('token');
      
      // Prepare contact data - address should be an object matching backend schema
      // Trim all values to remove whitespace
      const contactData = {
        username: formData.username.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        role: formData.role.trim(),
        address: {
          city: formData.city.trim(),
          district: formData.district.trim(),
          rescueLocation: formData.rescueLocation.trim()
        }
      };
      
      console.log('Sending contact data:', contactData); // Debug log
      console.log('Address object:', contactData.address); // Debug address specifically
      
      const response = await fetch('http://localhost:3000/api/contacts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(contactData)
      });
      
      console.log('Response status:', response.status); // Debug response status
      
      if (!response.ok) {
        const errorData = await response.json();
        console.error('Error response:', errorData); // Debug log
        console.error('Full error:', JSON.stringify(errorData, null, 2)); // More detailed error log
        alert(errorData.message || `添加联系人失败，请检查输入信息。错误: ${JSON.stringify(errorData)}`);
        return;
      }
      
      const data = await response.json();
      console.log('Contact added successfully:', data);
      console.log('Returned contact:', JSON.stringify(data.contact, null, 2)); // Log the returned contact object
      alert('添加联系人成功！');
      
      // Clear the form
      setFormData({
        username: '',
        email: '',
        phone: '',
        city: '',
        district: '',
        rescueLocation: '',
        role: ''
      });
      
      // Refresh contacts list
      const fetchResponse = await fetch('http://localhost:3000/api/contacts', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (fetchResponse.ok) {
        const contactsData = await fetchResponse.json();
        setContacts(contactsData);
      }
      
    } catch (error) {
      console.error('Error adding contact:', error);
      alert('网络错误，请稍后重试');
    }
  };

  return (
    <div className="min-h-screen bg-[#F5EBE0]">
      {/* Hero Section with Cat Image */}
      <section className="relative h-96 bg-cover bg-center" style={{ backgroundImage: 'url(https://placehold.co/1920x600/D7CCC8/5D4037?text=Cat+Image)' }}>
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent"></div>
        
        {/* Navigation */}
        <nav className="absolute top-0 left-0 right-0 flex justify-between items-center px-8 py-4 z-10">
          <div className="text-2xl text-white">🐾</div>
          <div className="flex gap-4 items-center relative">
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
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Title */}
        <div className="relative h-full flex items-center px-8 max-w-6xl mx-auto">
          <h1 className="text-7xl font-bold text-white" style={{ fontFamily: 'serif' }}>联系人</h1>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Left Column - Contact List */}
          <div>
            <h2 className="text-xl font-bold text-[#5D4037] mb-6">联系人查询</h2>

            {/* Pagination Controls and Search */}
            <div className="flex gap-4 mb-8">
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrevPage}
                  disabled={currentPage === 1}
                  className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:border-[#5D4037]"
                >
                  前一页
                </button>
                <span className="px-4 py-2 bg-white border border-gray-300 rounded-lg min-w-[60px] text-center">
                  {currentPage}
                </span>
                <button
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:border-[#5D4037]"
                >
                  后一页
                </button>
              </div>

              <div className="flex-1 relative">
                <input
                  type="text"
                  placeholder="搜索人名或职称"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2 pr-10 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-[#5D4037]"
                />
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                </svg>
              </div>
            </div>

            {/* Contact Cards */}
            <div className="space-y-4">
              {currentContacts.map((contact) => (
                <div key={contact._id} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-[#5D4037]">{contact.username}</p>
                    {contact.role && <p className="text-sm text-gray-600">{getRoleLabel(contact.role)}</p>}
                  </div>
                  <button 
                    onClick={() => {
                      setSelectedContact(contact);
                      setIsEditMode(false); // Reset edit mode when switching contacts
                    }}
                    className={`px-6 py-2 border-2 rounded-full transition-colors ${
                      selectedContact?._id === contact._id
                        ? 'bg-[#5D4037] text-white border-[#5D4037]'
                        : 'border-[#5D4037] text-[#5D4037] hover:bg-[#5D4037] hover:text-white'
                    }`}
                  >
                    {selectedContact?._id === contact._id ? '已打开' : '查看联络'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Contact Details or Add Contact Form */}
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            {selectedContact ? (
              // Show Contact Details
              <>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-[#5D4037]">{selectedContact.username}</h2>
                  <button 
                    onClick={() => {
                      setSelectedContact(null);
                      setIsEditMode(false); // Reset edit mode when closing
                    }}
                    className="text-gray-500 hover:text-[#5D4037]"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Role/Identity */}
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">身份</label>
                    {isEditMode ? (
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => setEditRoleDropdownOpen(!editRoleDropdownOpen)}
                          onBlur={(e) => {
                            setTimeout(() => {
                              setEditRoleDropdownOpen(false);
                            }, 200);
                          }}
                          className="w-full px-4 py-3 pr-10 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D4037] text-left text-gray-700"
                        >
                          {editContactData.role ? getRoleLabel(editContactData.role) : '选择身份'}
                        </button>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                        </svg>
                        {editRoleDropdownOpen && (
                          <div 
                            className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg"
                            onMouseDown={(e) => e.preventDefault()}
                          >
                            {roleOptions.map((role, index) => (
                              <div
                                key={index}
                                onClick={() => handleEditRoleSelect(role)}
                                className="px-4 py-2 hover:bg-[#F5EBE0] cursor-pointer text-[#5D4037]"
                              >
                                {role.label}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <input
                        type="text"
                        value={selectedContact.role ? getRoleLabel(selectedContact.role) : ''}
                        readOnly
                        className="w-full px-4 py-3 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none"
                      />
                    )}
                  </div>

                  {/* Full Name */}
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">用户名</label>
                    {isEditMode ? (
                      <input
                        type="text"
                        name="username"
                        value={editContactData.username}
                        onChange={handleEditInputChange}
                        className="w-full px-4 py-3 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D4037]"
                      />
                    ) : (
                      <input
                        type="text"
                        value={selectedContact.username || ''}
                        readOnly
                        className="w-full px-4 py-3 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none"
                      />
                    )}
                  </div>

                  {/* Email and Phone */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-600 mb-2">邮箱</label>
                      {isEditMode ? (
                        <input
                          type="email"
                          name="email"
                          value={editContactData.email}
                          onChange={handleEditInputChange}
                          className="w-full px-4 py-3 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D4037]"
                        />
                      ) : (
                        <input
                          type="email"
                          value={selectedContact.email || ''}
                          readOnly
                          className="w-full px-4 py-3 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none"
                        />
                      )}
                    </div>
                    <div>
                      <label className="block text-sm text-gray-600 mb-2">手机号</label>
                      {isEditMode ? (
                        <input
                          type="tel"
                          name="phone"
                          value={editContactData.phone}
                          onChange={handleEditInputChange}
                          className="w-full px-4 py-3 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D4037]"
                        />
                      ) : (
                        <input
                          type="tel"
                          value={selectedContact.phone || ''}
                          readOnly
                          className="w-full px-4 py-3 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none"
                        />
                      )}
                    </div>
                  </div>

                  {/* Address */}
                  <div>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      {/* City */}
                      <div>
                        <label className="block text-sm text-gray-600 mb-2">城市</label>
                        {isEditMode ? (
                          <div className="relative">
                            <button
                              type="button"
                              onClick={() => setEditCityDropdownOpen(!editCityDropdownOpen)}
                              onBlur={(e) => {
                                setTimeout(() => {
                                  setEditCityDropdownOpen(false);
                                }, 200);
                              }}
                              className="w-full px-4 py-3 pr-10 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D4037] text-left text-gray-700"
                            >
                              {editContactData.city || '城市'}
                            </button>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                            </svg>
                            {editCityDropdownOpen && (
                              <div 
                                className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto"
                                onMouseDown={(e) => e.preventDefault()}
                              >
                                {cities.map((city) => (
                                  <div
                                    key={city.id}
                                    onClick={() => handleEditCitySelect(city.name)}
                                    className="px-4 py-2 hover:bg-[#F5EBE0] cursor-pointer text-[#5D4037]"
                                  >
                                    {city.name}
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        ) : (
                          <input
                            type="text"
                            value={selectedContact.address?.city || ''}
                            readOnly
                            placeholder="城市"
                            className="w-full px-4 py-3 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none"
                          />
                        )}
                      </div>
                      {/* District */}
                      <div>
                        <label className="block text-sm text-gray-600 mb-2">区</label>
                        {isEditMode ? (
                          <div className="relative">
                            <button
                              type="button"
                              onClick={() => setEditDistrictDropdownOpen(!editDistrictDropdownOpen)}
                              onBlur={(e) => {
                                setTimeout(() => {
                                  setEditDistrictDropdownOpen(false);
                                }, 200);
                              }}
                              disabled={!editContactData.city}
                              className="w-full px-4 py-3 pr-10 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D4037] text-left text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              {editContactData.district || '区'}
                            </button>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                            </svg>
                            {editDistrictDropdownOpen && editContactData.city && (
                              <div 
                                className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto"
                                onMouseDown={(e) => e.preventDefault()}
                              >
                                {editAvailableDistricts.map((district, index) => (
                                  <div
                                    key={index}
                                    onClick={() => handleEditDistrictSelect(district)}
                                    className="px-4 py-2 hover:bg-[#F5EBE0] cursor-pointer text-[#5D4037]"
                                  >
                                    {district}
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        ) : (
                          <input
                            type="text"
                            value={selectedContact.address?.district || ''}
                            readOnly
                            placeholder="区"
                            className="w-full px-4 py-3 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none"
                          />
                        )}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm text-gray-600 mb-2">具体位置</label>
                      {isEditMode ? (
                        <input
                          type="text"
                          name="rescueLocation"
                          value={editContactData.rescueLocation}
                          onChange={handleEditInputChange}
                          placeholder="具体位置"
                          className="w-full px-4 py-3 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D4037]"
                        />
                      ) : (
                        <input
                          type="text"
                          value={selectedContact.address?.rescueLocation || ''}
                          readOnly
                          placeholder="具体位置"
                          className="w-full px-4 py-3 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none"
                        />
                      )}
                    </div>
                  </div>

                  {/* Update Button */}
                  <button
                    type="button"
                    onClick={handleUpdateClick}
                    className="w-full px-8 py-4 bg-[#5D4037] text-white rounded-full hover:bg-[#4E342E] transition-colors text-lg font-semibold"
                  >
                    {isEditMode ? '确认更改' : '更改信息'}
                  </button>
                </div>
              </>
            ) : (
              // Show Add Contact Form
              <>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-[#5D4037]">添加联系人</h2>
                  
                  {/* Role Dropdown */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
                      className="px-4 py-2 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D4037] flex items-center gap-2 min-w-[140px] justify-between"
                    >
                      <span className={formData.role ? 'text-black text-sm' : 'text-gray-400 text-sm'}>
                        {formData.role ? roleOptions.find(r => r.value === formData.role)?.label : '选择身份'}
                      </span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    {isRoleDropdownOpen && (
                      <div className="absolute right-0 z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg">
                        {roleOptions.map((role, index) => (
                          <div
                            key={index}
                            onClick={() => handleRoleSelect(role)}
                            className="px-4 py-2 hover:bg-[#F5EBE0] cursor-pointer text-sm"
                          >
                            {role.label}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Full Name */}
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">用户名</label>
                    <input
                      type="text"
                      name="username"
                      placeholder="John Anderson"
                      value={formData.username}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D4037]"
                    />
                  </div>

                  {/* Email and Phone */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-600 mb-2">邮箱</label>
                      <input
                        type="email"
                        name="email"
                        placeholder="john.anderson@gmail..."
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D4037]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-600 mb-2">手机号</label>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="+1 (XXX) 115-XXXX"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D4037]"
                      />
                    </div>
                  </div>

                  {/* Address Section */}
                  <div className="space-y-4">
                    {/* City and District */}
                    <div className="grid grid-cols-2 gap-4">
                      {/* City Dropdown */}
                      <div className="relative">
                        <label className="block text-sm text-gray-600 mb-2">城市</label>
                        <button
                          type="button"
                          onClick={() => setIsCityDropdownOpen(!isCityDropdownOpen)}
                          className="w-full px-4 py-3 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D4037] text-left flex justify-between items-center"
                        >
                          <span className={formData.city ? 'text-black' : 'text-gray-400'}>
                            {formData.city || '城市'}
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
                                className="px-4 py-2 hover:bg-[#F5EBE0] cursor-pointer"
                              >
                                {city.name}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* District Dropdown */}
                      <div className="relative">
                        <label className="block text-sm text-gray-600 mb-2">区</label>
                        <button
                          type="button"
                          onClick={() => setIsDistrictDropdownOpen(!isDistrictDropdownOpen)}
                          disabled={!formData.city}
                          className="w-full px-4 py-3 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D4037] text-left flex justify-between items-center disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <span className={formData.district ? 'text-black' : 'text-gray-400'}>
                            {formData.district || '区'}
                          </span>
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                        {isDistrictDropdownOpen && formData.city && (
                          <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                            {availableDistricts.map((district, index) => (
                              <div
                                key={index}
                                onClick={() => handleDistrictSelect(district)}
                                className="px-4 py-2 hover:bg-[#F5EBE0] cursor-pointer"
                              >
                                {district}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Specific Location */}
                    <div>
                      <label className="block text-sm text-gray-600 mb-2">具体位置</label>
                      <input
                        type="text"
                        name="rescueLocation"
                        placeholder="具体位置"
                        value={formData.rescueLocation}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D4037]"
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full px-8 py-4 bg-[#5D4037] text-white rounded-full hover:bg-[#4E342E] transition-colors text-lg font-semibold"
                  >
                    添加
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative mt-16 bg-cover bg-center min-h-screen" style={{ backgroundImage: 'url(https://placehold.co/1920x1080/4E342E/FFFFFF?text=Dog+Running)' }}>
        <div className="bg-gradient-to-t from-black/70 to-black/40 text-white py-16 px-8 min-h-screen flex flex-col items-center justify-between">
          <div className="text-center pt-8">
            <div className="text-6xl mb-4">🐾</div>
          </div>
          
          <div className="text-center space-y-3 text-lg font-bold">
            <p className="hover:text-gray-300 cursor-pointer">旺汪家园的故事</p>
            <p className="hover:text-gray-300 cursor-pointer">猫狗档案库</p>
            <p className="hover:text-gray-300 cursor-pointer">活动信息</p>
            <p className="hover:text-gray-300 cursor-pointer">基地联系方式</p>
          </div>

          {/* Copyright */}
          <div className="text-center text-sm opacity-75 pb-4">
            <p>© 2025, All Rights Reserved</p>
          </div>

          {/* Large Footer Title */}
          <div className="text-center pb-8">
            <h2 className="text-7xl md:text-9xl font-bold opacity-90" style={{ fontFamily: 'serif' }}>旺汪家园</h2>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Contacts;
