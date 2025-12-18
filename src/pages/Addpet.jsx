import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Addpet = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isContactDropdownOpen, setIsContactDropdownOpen] = useState(false);
  const [isCityDropdownOpen, setIsCityDropdownOpen] = useState(false);
  const [isDistrictDropdownOpen, setIsDistrictDropdownOpen] = useState(false);
  const [isYearDropdownOpen, setIsYearDropdownOpen] = useState(false);
  const [isMonthDropdownOpen, setIsMonthDropdownOpen] = useState(false);
  const [isDayDropdownOpen, setIsDayDropdownOpen] = useState(false);
  const [isGenderDropdownOpen, setIsGenderDropdownOpen] = useState(false);
  const [isStatusDropdownOpen, setIsStatusDropdownOpen] = useState(false);
  const [contactSearchQuery, setContactSearchQuery] = useState('');
  const [selectedImages, setSelectedImages] = useState([]);
  const [petSearchQuery, setPetSearchQuery] = useState('');
  const [currentPetPage, setCurrentPetPage] = useState(1);
  const [selectedPet, setSelectedPet] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [petDetails, setPetDetails] = useState({});
  const [loadingPetDetails, setLoadingPetDetails] = useState(false);
  const [editPetData, setEditPetData] = useState({
    type: '',
    breed: '',
    age: '',
    city: '',
    district: '',
    rescueLocation: '',
    rescueYear: '',
    rescueMonth: '',
    rescueDay: '',
    fosterId: '',
    description: '',
    images: []
  });
  const [editCityDropdownOpen, setEditCityDropdownOpen] = useState(false);
  const [editDistrictDropdownOpen, setEditDistrictDropdownOpen] = useState(false);
  const [editYearDropdownOpen, setEditYearDropdownOpen] = useState(false);
  const [editMonthDropdownOpen, setEditMonthDropdownOpen] = useState(false);
  const [editDayDropdownOpen, setEditDayDropdownOpen] = useState(false);
  const [editContactDropdownOpen, setEditContactDropdownOpen] = useState(false);
  const [editGenderDropdownOpen, setEditGenderDropdownOpen] = useState(false);
  const [editStatusDropdownOpen, setEditStatusDropdownOpen] = useState(false);
  const [editContactSearchQuery, setEditContactSearchQuery] = useState('');
  const [availableContacts, setAvailableContacts] = useState([]);
  const [allPets, setAllPets] = useState([]);
  const [formData, setFormData] = useState({
    type: '',
    name: '',
    age: '',
    gender: '',
    breed: '',
    city: '',
    district: '',
    rescueLocation: '',
    rescueYear: '',
    rescueMonth: '',
    rescueDay: '',
    fosterId: '',
    status: '未被领养',
    description: ''
  });

  // type options
  const typeOptions = ['小猫', '小狗'];
  
  // Gender options
  const genderOptions = ['公', '母'];
  
  // Status options
  const statusOptions = ['已被领养', '未被领养'];



  // Fetch pets from backend on component mount
  React.useEffect(() => {
    const fetchPets = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('http://localhost:3000/api/pets', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (response.ok) {
          const data = await response.json();
          console.log('Fetched pets data:', data); // Debug log
          // Map pets to the expected format
          const formattedPets = data.map(pet => ({
            id: pet._id,
            type: pet.type,
            name: pet.name,
            age: pet.age ? pet.age.toString() : ''
          }));
          console.log('Formatted pets:', formattedPets); // Debug log
          setAllPets(formattedPets);
        } else {
          console.error('Failed to fetch pets');
        }
      } catch (error) {
        console.error('Error fetching pets:', error);
      }
    };
    
    fetchPets();
  }, []);

  // Filter pets based on search query
  const filteredPets = allPets.filter(pet => {
    const searchLower = petSearchQuery.toLowerCase();
    return (
      (pet.name && pet.name.toLowerCase().includes(searchLower)) ||
      (pet.type && pet.type.toLowerCase().includes(searchLower)) ||
      (pet.age && pet.age.toString().includes(searchLower))
    );
  });

  // Pagination for filtered pets
  const petsPerPage = 10;
  const totalPetPages = Math.ceil(filteredPets.length / petsPerPage);
  const startIndex = (currentPetPage - 1) * petsPerPage;
  const endIndex = startIndex + petsPerPage;
  const currentPagePets = filteredPets.slice(startIndex, endIndex);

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

  // Date options
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 10 }, (_, i) => currentYear - i);
  const months = Array.from({ length: 12 }, (_, i) => i + 1);
  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  // Fetch pet details when a pet is selected
  React.useEffect(() => {
    const fetchPetDetails = async () => {
      if (!selectedPet) {
        return;
      }
      
      setLoadingPetDetails(true);
      try {
        const token = localStorage.getItem('token');
        const response = await fetch(`http://localhost:3000/api/pets/name/${encodeURIComponent(selectedPet.name)}`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (response.ok) {
          const data = await response.json();
          console.log('Fetched pet details:', data);
          
          // Parse the rescue location if it exists
          let city = '', district = '', rescueLocation = '';
          if (data.rescueLocation) {
            // Handle nested object structure
            city = data.rescueLocation.city || '';
            district = data.rescueLocation.district || '';
            rescueLocation = data.rescueLocation.detailedAddress || '';
          }
          
          // Parse the rescue time if it exists
          let rescueYear = '', rescueMonth = '', rescueDay = '';
          if (data.rescueTime) {
            const date = new Date(data.rescueTime);
            rescueYear = date.getFullYear().toString();
            rescueMonth = (date.getMonth() + 1).toString();
            rescueDay = date.getDate().toString();
          }
          
          // Find foster contact name from fosterId
          let fosterName = '';
          if (data.fosterId) {
            try {
              console.log('=== Foster Contact Fetch ===');
              console.log('fosterId from pet:', data.fosterId);
              
              // Fetch contact details by ID from backend
              const contactResponse = await fetch(`http://localhost:3000/api/contacts/${data.fosterId}`, {
                headers: {
                  'Authorization': `Bearer ${token}`
                }
              });
              
              if (contactResponse.ok) {
                const contactData = await contactResponse.json();
                console.log('Fetched contact data:', contactData);
                fosterName = contactData.username || contactData.name || '';
                console.log('Foster name:', fosterName);
              } else {
                console.error('Failed to fetch contact, status:', contactResponse.status);
              }
            } catch (error) {
              console.error('Error fetching contact:', error);
            }
            
            console.log('===========================');
          }
          
          // Store the fetched details
          const petDetailsData = {
            type: data.type || selectedPet.type,
            breed: data.breed || '',
            age: data.age ? data.age.toString() : selectedPet.age,
            gender: data.gender || '',
            city: city,
            district: district,
            rescueLocation: rescueLocation,
            rescueYear: rescueYear,
            rescueMonth: rescueMonth,
            rescueDay: rescueDay,
            fosterId: data.fosterId || '',
            fosterName: fosterName,
            status: data.status || '',
            description: data.description || '',
            images: data.images || []
          };
          
          setPetDetails(prev => ({
            ...prev,
            [selectedPet.id]: petDetailsData
          }));
        } else {
          console.error('Failed to fetch pet details');
        }
      } catch (error) {
        console.error('Error fetching pet details:', error);
      } finally {
        setLoadingPetDetails(false);
      }
    };
    
    fetchPetDetails();
  }, [selectedPet]);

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
          // Map contacts to the expected format
          const formattedContacts = data.map(contact => ({
            id: contact._id,
            name: contact.name || contact.username // Use name if available, otherwise username
          }));
          setAvailableContacts(formattedContacts);
        } else {
          console.error('Failed to fetch contacts');
        }
      } catch (error) {
        console.error('Error fetching contacts:', error);
      }
    };
    
    fetchContacts();
  }, []);

  const selectedCityData = cities.find(city => city.name === formData.city);
  const availableDistricts = selectedCityData ? selectedCityData.districts : [];

  const filteredContacts = availableContacts.filter(contact =>
    contact.name.toLowerCase().includes(contactSearchQuery.toLowerCase())
  );

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleContactSearch = (e) => {
    setContactSearchQuery(e.target.value);
    setFormData(prev => ({
      ...prev,
      fosterId: e.target.value
    }));
    setIsContactDropdownOpen(true);
  };

  const handleContactSelect = async (contactName) => {
    // Fetch contact ID from backend using username
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:3000/api/contacts/username/${encodeURIComponent(contactName)}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const contactData = await response.json();
        console.log('Fetched contact by username:', contactData);
        
        // Store the contact ID (_id from MongoDB)
        setFormData(prev => ({
          ...prev,
          fosterId: contactData._id
        }));
        setContactSearchQuery(contactName);
      } else {
        console.error('Failed to fetch contact by username');
        // Fallback: just store the name
        setFormData(prev => ({
          ...prev,
          fosterId: contactName
        }));
        setContactSearchQuery(contactName);
      }
    } catch (error) {
      console.error('Error fetching contact by username:', error);
      // Fallback: just store the name
      setFormData(prev => ({
        ...prev,
        fosterId: contactName
      }));
      setContactSearchQuery(contactName);
    }
    
    setIsContactDropdownOpen(false);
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

  const handleYearSelect = (year) => {
    setFormData(prev => ({
      ...prev,
      rescueYear: year.toString()
    }));
    setIsYearDropdownOpen(false);
  };

  const handleMonthSelect = (month) => {
    setFormData(prev => ({
      ...prev,
      rescueMonth: month.toString()
    }));
    setIsMonthDropdownOpen(false);
  };

  const handleDaySelect = (day) => {
    setFormData(prev => ({
      ...prev,
      rescueDay: day.toString()
    }));
    setIsDayDropdownOpen(false);
  };

  const handleGenderSelect = (gender) => {
    setFormData(prev => ({
      ...prev,
      gender: gender
    }));
    setIsGenderDropdownOpen(false);
  };

  const handletypeSelect = (type) => {
    setFormData(prev => ({
      ...prev,
      type: type
    }));
  };

  const handleStatusSelect = (status) => {
    setFormData(prev => ({
      ...prev,
      status: status
    }));
    setIsStatusDropdownOpen(false);
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    setSelectedImages(prev => [...prev, ...files]);
  };

  const handleRemoveImage = (index) => {
    setSelectedImages(prev => prev.filter((_, i) => i !== index));
  };

  const handlePrevPetPage = () => {
    if (currentPetPage > 1) {
      setCurrentPetPage(currentPetPage - 1);
    }
  };

  const handleNextPetPage = () => {
    if (currentPetPage < totalPetPages) {
      setCurrentPetPage(currentPetPage + 1);
    }
  };

  // Reset to page 1 when search query changes
  React.useEffect(() => {
    setCurrentPetPage(1);
  }, [petSearchQuery]);

  // Handle edit mode toggle
  const handleEditClick = async () => {
    if (!isEditMode) {
      // Entering edit mode - populate with current or saved data
      const currentDetails = petDetails[selectedPet?.id] || {
        type: selectedPet?.type || '',
        breed: '',
        age: selectedPet?.age || '',
        gender: '',
        city: '',
        district: '',
        rescueLocation: '',
        rescueYear: '',
        rescueMonth: '',
        rescueDay: '',
        fosterId: '',
        status: '',
        description: '',
        images: []
      };
      setEditPetData(currentDetails);
      setEditContactSearchQuery(currentDetails.fosterId || '');
      setIsEditMode(true);
    } else {
      // Confirm changes - send update to backend
      try {
        const token = localStorage.getItem('token');
        
        // Construct rescueTime from year, month, day
        const rescueDate = new Date(
          parseInt(editPetData.rescueYear),
          parseInt(editPetData.rescueMonth) - 1,
          parseInt(editPetData.rescueDay)
        );
        
        // Create FormData for file upload (backend expects multipart/form-data)
        const formData = new FormData();
        
        // Append all fields to FormData
        formData.append('type', editPetData.type);
        formData.append('name', selectedPet.name);  // Name doesn't change
        formData.append('gender', editPetData.gender);
        formData.append('age', editPetData.age);
        formData.append('breed', editPetData.breed);
        formData.append('status', editPetData.status);
        formData.append('description', editPetData.description);
        
        // Append rescueLocation as JSON string (backend expects nested object)
        const rescueLocationObj = {
          city: editPetData.city,
          district: editPetData.district,
          detailedAddress: editPetData.rescueLocation
        };
        formData.append('rescueLocation', JSON.stringify(rescueLocationObj));
        
        // Append rescueTime as ISO string
        formData.append('rescueTime', rescueDate.toISOString());
        
        // Append fosterId
        formData.append('fosterId', editPetData.fosterId);
        
        // Handle images: only send new uploaded file if exists
        // If user uploaded new image, it will replace all old images
        // If no new upload, backend should keep existing images unchanged
        if (editPetData.images && editPetData.images.length > 0) {
          const newImageFile = editPetData.images.find(img => typeof img !== 'string');
          if (newImageFile) {
            formData.append('image', newImageFile);
            console.log('Sending new image file - will replace all existing images');
          } else {
            console.log('No new image uploaded - keeping existing images');
          }
        }
        
        console.log('=== Update Pet Debug ===');
        console.log('Pet ID:', selectedPet.id);
        console.log('Form Data:', {
          type: editPetData.type,
          name: selectedPet.name,
          gender: editPetData.gender,
          age: editPetData.age,
          breed: editPetData.breed,
          status: editPetData.status,
          description: editPetData.description,
          rescueLocation: rescueLocationObj,
          rescueTime: rescueDate.toISOString(),
          fosterId: editPetData.fosterId,
          hasImage: editPetData.images && editPetData.images.length > 0
        });
        console.log('========================');
        
        const response = await fetch(`http://localhost:3000/api/pets/update/${selectedPet.id}`, {
          method: 'PUT',
          headers: {
            'Authorization': `Bearer ${token}`
            // Don't set Content-Type - browser will set it automatically with boundary for FormData
          },
          body: formData
        });
        
        if (!response.ok) {
          const errorData = await response.json();
          console.error('=== Update Failed ===');
          console.error('Status:', response.status);
          console.error('Error:', errorData);
          console.error('====================');
          alert(errorData.message || '更新失败，请检查输入信息');
          return;
        }
        
        const data = await response.json();
        console.log('Pet updated successfully:', data);
        alert('更新成功！');
        
        // Update local state
        setPetDetails(prev => ({
          ...prev,
          [selectedPet.id]: { ...editPetData }
        }));
        setIsEditMode(false);
        
      } catch (error) {
        console.error('Error updating pet:', error);
        alert('网络错误，请稍后重试');
      }
    }
  };

  const handleEditInputChange = (e) => {
    const { name, value } = e.target;
    setEditPetData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleEditCitySelect = (cityName) => {
    setEditPetData(prev => ({
      ...prev,
      city: cityName,
      district: ''
    }));
    setEditCityDropdownOpen(false);
  };

  const handleEditDistrictSelect = (districtName) => {
    setEditPetData(prev => ({
      ...prev,
      district: districtName
    }));
    setEditDistrictDropdownOpen(false);
  };

  const handleEditYearSelect = (year) => {
    setEditPetData(prev => ({
      ...prev,
      rescueYear: year.toString()
    }));
    setEditYearDropdownOpen(false);
  };

  const handleEditMonthSelect = (month) => {
    setEditPetData(prev => ({
      ...prev,
      rescueMonth: month.toString()
    }));
    setEditMonthDropdownOpen(false);
  };

  const handleEditDaySelect = (day) => {
    setEditPetData(prev => ({
      ...prev,
      rescueDay: day.toString()
    }));
    setEditDayDropdownOpen(false);
  };

  const handleEditGenderSelect = (gender) => {
    setEditPetData(prev => ({
      ...prev,
      gender: gender
    }));
    setEditGenderDropdownOpen(false);
  };

  const handleEditStatusSelect = (status) => {
    setEditPetData(prev => ({
      ...prev,
      status: status
    }));
    setEditStatusDropdownOpen(false);
  };

  const handleEditContactSearch = (e) => {
    setEditContactSearchQuery(e.target.value);
    setEditPetData(prev => ({
      ...prev,
      fosterId: e.target.value
    }));
    setEditContactDropdownOpen(true);
  };

  const handleEditContactSelect = async (contactName) => {
    // Fetch contact ID from backend using username
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:3000/api/contacts/username/${encodeURIComponent(contactName)}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const contactData = await response.json();
        console.log('Fetched contact by username (edit mode):', contactData);
        
        // Store the contact ID (_id from MongoDB)
        setEditPetData(prev => ({
          ...prev,
          fosterId: contactData._id
        }));
        setEditContactSearchQuery(contactName);
      } else {
        console.error('Failed to fetch contact by username in edit mode');
        // Fallback: just store the name
        setEditPetData(prev => ({
          ...prev,
          fosterId: contactName
        }));
        setEditContactSearchQuery(contactName);
      }
    } catch (error) {
      console.error('Error fetching contact by username in edit mode:', error);
      // Fallback: just store the name
      setEditPetData(prev => ({
        ...prev,
        fosterId: contactName
      }));
      setEditContactSearchQuery(contactName);
    }
    
    setEditContactDropdownOpen(false);
  };

  const handleEditImageUpload = (e) => {
    const files = Array.from(e.target.files);
    // Replace all existing images with new upload (don't append)
    setEditPetData(prev => ({
      ...prev,
      images: files  // Replace, not append
    }));
  };

  const handleRemoveEditImage = (index) => {
    setEditPetData(prev => ({
      ...prev,
      images: (prev.images || []).filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate all required fields
    if (!formData.type) {
      alert('请选择动物类型（小猫或小狗）');
      return;
    }
    
    if (!formData.name || formData.name.trim() === '') {
      alert('请输入动物姓名或代号');
      return;
    }
    
    if (!formData.gender) {
      alert('请选择性别');
      return;
    }
    
    if (!formData.age || formData.age.trim() === '') {
      alert('请输入年龄');
      return;
    }
    
    if (!formData.breed || formData.breed.trim() === '') {
      alert('请输入品种');
      return;
    }
    
    if (!formData.city) {
      alert('请选择城市');
      return;
    }
    
    if (!formData.district) {
      alert('请选择区');
      return;
    }
    
    if (!formData.rescueLocation || formData.rescueLocation.trim() === '') {
      alert('请输入具体位置');
      return;
    }
    
    if (!formData.rescueYear || !formData.rescueMonth || !formData.rescueDay) {
      alert('请选择完整的救助时间（年、月、日）');
      return;
    }
    
    if (!formData.fosterId || formData.fosterId.trim() === '') {
      alert('请选择或输入救助联系人');
      return;
    }
    
    if (!formData.status) {
      alert('请选择状态');
      return;
    }
    
    if (!formData.description || formData.description.trim() === '') {
      alert('请输入备注信息');
      return;
    }
    
    // Create FormData for file upload
    const submitFormData = new FormData();
    
    // Append all fields to FormData
    submitFormData.append('type', formData.type);
    submitFormData.append('name', formData.name);
    submitFormData.append('age', formData.age);
    submitFormData.append('gender', formData.gender);
    submitFormData.append('breed', formData.breed);
    submitFormData.append('rescueLocation', `${formData.city} ${formData.district} ${formData.rescueLocation}`);
    
    // Convert Date to ISO string for backend
    const rescueDate = new Date(parseInt(formData.rescueYear), parseInt(formData.rescueMonth) - 1, parseInt(formData.rescueDay));
    submitFormData.append('rescueTime', rescueDate.toISOString());
    
    submitFormData.append('fosterId', formData.fosterId);
    submitFormData.append('status', formData.status);
    submitFormData.append('description', formData.description);
    
    // Append image file if exists (only the first one for now)
    if (selectedImages.length > 0) {
      submitFormData.append('image', selectedImages[0]);
    }
    
    try {
      // Get token from localStorage
      const token = localStorage.getItem('token');
      
      const response = await fetch('http://localhost:3000/api/pets/add', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}` // Don't set Content-Type - browser will set it automatically with boundary
        },
        body: submitFormData // Send FormData instead of JSON
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        // alert(errorData.message || '添加动物失败，请检查输入信息');
        alert(errorData.message);
        return;
      }
      
      const data = await response.json();
      console.log('Pet added successfully:', data);
      alert('添加动物成功！');
      
      // Clear the form
      setFormData({
        type: '',
        name: '',
        age: '',
        gender: '',
        breed: '',
        city: '',
        district: '',
        rescueLocation: '',
        rescueYear: '',
        rescueMonth: '',
        rescueDay: '',
        fosterId: '',
        status: '未被领养',
        description: ''
      });
      setSelectedImages([]);
      setContactSearchQuery('');
      
    } catch (error) {
      console.error('Error adding pet:', error);
      alert('网络错误，请稍后重试');
    }
  };

  return (
    <div className="min-h-screen bg-[#F5EBE0]">
      {/* Hero Section with Cat Image */}
      <section className="relative h-[400px] bg-cover bg-center" style={{ backgroundImage: 'url(https://placehold.co/1920x600/D7CCC8/5D4037?text=Cat+Image)' }}>
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-transparent"></div>
        
        {/* Navigation */}
        <nav className="absolute top-0 left-0 right-0 flex justify-between items-center px-8 py-4 z-10">
          <div className="text-2xl text-white cursor-pointer">🐾</div>
          <div className="flex gap-4 items-center relative">
            <Link to="/file">
              <button className="px-6 py-2 border-2 border-white text-white rounded-full hover:bg-white hover:text-[#5D4037] transition-colors">
                返回档案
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

        {/* Title */}
        <div className="relative h-full flex items-center px-8 max-w-6xl mx-auto">
          <h1 className="text-7xl font-bold text-white" style={{ fontFamily: 'serif' }}>添加猫狗</h1>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Left Column - Filter Options */}
          <div>
            {/* Header with Search and Pagination */}
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-lg font-semibold text-[#5D4037]">所有的小猫小狗</h2>
              
              <div className="flex items-center gap-4">
                {/* Search Box */}
                <div className="relative">
                  <input
                    type="text"
                    placeholder="搜索..."
                    value={petSearchQuery}
                    onChange={(e) => setPetSearchQuery(e.target.value)}
                    className="px-4 py-2 pr-10 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-[#5D4037] text-sm w-48"
                  />
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                  </svg>
                </div>

                {/* Pagination Controls */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={handlePrevPetPage}
                    disabled={currentPetPage === 1}
                    className="p-1 text-gray-600 hover:text-[#5D4037] disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                    </svg>
                  </button>
                  
                  <span className="text-sm font-medium text-[#5D4037] min-w-[50px] text-center">
                    {currentPetPage} / {totalPetPages}
                  </span>
                  
                  <button
                    onClick={handleNextPetPage}
                    disabled={currentPetPage === totalPetPages}
                    className="p-1 text-gray-600 hover:text-[#5D4037] disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Filter Buttons */}
            <div className="space-y-8">
              {currentPagePets.length > 0 ? (
                currentPagePets.map((pet) => (
                  <div key={pet.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <span className="px-6 py-3 bg-white border-2 border-[#5D4037] text-[#5D4037] rounded-full text-lg font-semibold">{pet.type}</span>
                      <span className="text-lg text-gray-600">{pet.name}</span>
                      <span className="text-lg text-gray-600">{pet.age} 岁</span>
                    </div>
                    <button 
                      onClick={() => setSelectedPet(selectedPet?.id === pet.id ? null : pet)}
                      className={`px-8 py-3 border-2 rounded-full transition-colors text-base ${
                        selectedPet?.id === pet.id
                          ? 'bg-[#5D4037] text-white border-[#5D4037]'
                          : 'border-[#5D4037] text-[#5D4037] hover:bg-[#5D4037] hover:text-white'
                      }`}
                    >
                      {selectedPet?.id === pet.id ? '已打开' : '查看信息'}
                    </button>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">
                  没有找到相关动物
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Pet Detail or Add Pet Form */}
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            {selectedPet ? (
              /* Pet Detail View */
              <>
                <div className="flex justify-between items-start mb-6">
                  <h2 className="text-2xl font-bold text-[#5D4037]">{selectedPet.name}</h2>
                  <button 
                    onClick={() => {
                      setSelectedPet(null);
                      setIsEditMode(false);
                    }}
                    className="text-gray-500 hover:text-[#5D4037] text-3xl leading-none"
                  >
                    ×
                  </button>
                </div>

                <div className="space-y-6">
                  {/* type Selection */}
                  <div>
                    <div className="flex gap-3">
                      {typeOptions.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => {
                            if (isEditMode) {
                              setEditPetData(prev => ({
                                ...prev,
                                type: type
                              }));
                            }
                          }}
                          className={`px-6 py-2 rounded-full text-base font-semibold transition-colors ${
                            (isEditMode ? editPetData.type : selectedPet.type) === type
                              ? 'bg-[#5D4037] text-white border-2 border-[#5D4037]'
                              : 'bg-white text-[#5D4037] border-2 border-[#5D4037] hover:bg-[#5D4037] hover:text-white'
                          } ${!isEditMode ? 'cursor-default' : ''}`}
                          disabled={!isEditMode}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Breed, Age, and Gender */}
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm text-gray-600 mb-2">品种</label>
                      <input
                        type="text"
                        name="breed"
                        value={isEditMode ? editPetData.breed : (petDetails[selectedPet?.id]?.breed || '')}
                        onChange={handleEditInputChange}
                        readOnly={!isEditMode}
                        className="w-full px-4 py-3 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D4037]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-600 mb-2">年龄</label>
                      {isEditMode ? (
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            name="age"
                            value={editPetData.age}
                            onChange={handleEditInputChange}
                            className="w-20 px-4 py-3 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D4037]"
                          />
                          <span className="text-2xl text-[#5D4037] font-medium">岁</span>
                        </div>
                      ) : (
                        <input
                          type="text"
                          value={petDetails[selectedPet?.id]?.age || selectedPet.age}
                          readOnly
                          className="w-full px-4 py-3 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none"
                        />
                      )}
                    </div>
                    <div>
                      <label className="block text-sm text-gray-600 mb-2">性别</label>
                      {isEditMode ? (
                        <div className="relative">
                          <button
                            type="button"
                            onClick={() => setEditGenderDropdownOpen(!editGenderDropdownOpen)}
                            onBlur={(e) => {
                              setTimeout(() => {
                                setEditGenderDropdownOpen(false);
                              }, 200);
                            }}
                            className="w-full px-4 py-3 pr-10 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D4037] text-left text-gray-700"
                          >
                            {editPetData.gender || '性别'}
                          </button>
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                          </svg>
                          {editGenderDropdownOpen && (
                            <div 
                              className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg"
                              onMouseDown={(e) => e.preventDefault()}
                            >
                              {genderOptions.map((gender, index) => (
                                <div
                                  key={index}
                                  onClick={() => handleEditGenderSelect(gender)}
                                  className="px-4 py-2 hover:bg-[#F5EBE0] cursor-pointer text-[#5D4037]"
                                >
                                  {gender}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ) : (
                        <input
                          type="text"
                          value={petDetails[selectedPet?.id]?.gender || ''}
                          readOnly
                          className="w-full px-4 py-3 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none"
                        />
                      )}
                    </div>
                  </div>

                  {/* Rescue Location */}
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">救助位置</label>
                    {isEditMode ? (
                      <>
                        {/* City and District on first row */}
                        <div className="grid grid-cols-2 gap-4 mb-4">
                          {/* City Dropdown */}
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
                              {editPetData.city || '城市'}
                            </button>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                            </svg>
                            {editCityDropdownOpen && (
                              <div 
                                className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-48 overflow-y-auto"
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

                          {/* District Dropdown */}
                          <div className="relative">
                            <button
                              type="button"
                              onClick={() => editPetData.city && setEditDistrictDropdownOpen(!editDistrictDropdownOpen)}
                              onBlur={(e) => {
                                setTimeout(() => {
                                  setEditDistrictDropdownOpen(false);
                                }, 200);
                              }}
                              disabled={!editPetData.city}
                              className="w-full px-4 py-3 pr-10 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D4037] text-left text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              {editPetData.district || '区'}
                            </button>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                            </svg>
                            {editDistrictDropdownOpen && editPetData.city && (
                              <div 
                                className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-48 overflow-y-auto"
                                onMouseDown={(e) => e.preventDefault()}
                              >
                                {cities.find(c => c.name === editPetData.city)?.districts.map((district, index) => (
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
                        </div>

                        {/* Specific Location Input - Second row, full width */}
                        <div>
                          <input
                            type="text"
                            name="rescueLocation"
                            placeholder="具体位置"
                            value={editPetData.rescueLocation}
                            onChange={handleEditInputChange}
                            className="w-full px-4 py-3 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D4037]"
                          />
                        </div>
                      </>
                    ) : (
                      <>
                        {/* City and District on first row */}
                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <input
                            type="text"
                            value={petDetails[selectedPet?.id]?.city || ''}
                            readOnly
                            placeholder="城市"
                            className="w-full px-4 py-3 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none"
                          />
                          <input
                            type="text"
                            value={petDetails[selectedPet?.id]?.district || ''}
                            readOnly
                            placeholder="区"
                            className="w-full px-4 py-3 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none"
                          />
                        </div>
                        {/* Specific Location - Second row, full width */}
                        <div>
                          <input
                            type="text"
                            value={petDetails[selectedPet?.id]?.rescueLocation || ''}
                            readOnly
                            placeholder="具体位置"
                            className="w-full px-4 py-3 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none"
                          />
                        </div>
                      </>
                    )}
                  </div>

                  {/* Rescue Time and Rescuer */}
                  <div>
                    <div className="grid grid-cols-[1fr_1.2fr] gap-4">
                      {/* Rescue Time */}
                      <div>
                        <label className="block text-sm text-gray-600 mb-2">救助时间</label>
                        {isEditMode ? (
                          <div className="grid grid-cols-3 gap-1.5">
                            {/* Year Dropdown */}
                            <div className="relative">
                              <button
                                type="button"
                                onClick={() => setEditYearDropdownOpen(!editYearDropdownOpen)}
                                onBlur={(e) => {
                                  setTimeout(() => {
                                    setEditYearDropdownOpen(false);
                                  }, 200);
                                }}
                                className="w-full px-2 py-3 pr-6 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D4037] text-left text-gray-700 text-sm"
                              >
                                {editPetData.rescueYear || '年'}
                              </button>
                              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3.5 h-3.5 absolute right-1.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                              </svg>
                              {editYearDropdownOpen && (
                                <div 
                                  className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-48 overflow-y-auto"
                                  onMouseDown={(e) => e.preventDefault()}
                                >
                                  {years.map((year) => (
                                    <div
                                      key={year}
                                      onClick={() => handleEditYearSelect(year)}
                                      className="px-3 py-2 hover:bg-[#F5EBE0] cursor-pointer text-[#5D4037] text-sm"
                                    >
                                      {year}
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>

                            {/* Month Dropdown */}
                            <div className="relative">
                              <button
                                type="button"
                                onClick={() => setEditMonthDropdownOpen(!editMonthDropdownOpen)}
                                onBlur={(e) => {
                                  setTimeout(() => {
                                    setEditMonthDropdownOpen(false);
                                  }, 200);
                                }}
                                className="w-full px-2 py-3 pr-6 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D4037] text-left text-gray-700 text-sm"
                              >
                                {editPetData.rescueMonth || '月'}
                              </button>
                              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3.5 h-3.5 absolute right-1.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                              </svg>
                              {editMonthDropdownOpen && (
                                <div 
                                  className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-48 overflow-y-auto"
                                  onMouseDown={(e) => e.preventDefault()}
                                >
                                  {months.map((month) => (
                                    <div
                                      key={month}
                                      onClick={() => handleEditMonthSelect(month)}
                                      className="px-3 py-2 hover:bg-[#F5EBE0] cursor-pointer text-[#5D4037] text-sm"
                                    >
                                      {month}
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>

                            {/* Day Dropdown */}
                            <div className="relative">
                              <button
                                type="button"
                                onClick={() => setEditDayDropdownOpen(!editDayDropdownOpen)}
                                onBlur={(e) => {
                                  setTimeout(() => {
                                    setEditDayDropdownOpen(false);
                                  }, 200);
                                }}
                                className="w-full px-2 py-3 pr-6 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D4037] text-left text-gray-700 text-sm"
                              >
                                {editPetData.rescueDay || '日'}
                              </button>
                              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3.5 h-3.5 absolute right-1.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                              </svg>
                              {editDayDropdownOpen && (
                                <div 
                                  className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-48 overflow-y-auto"
                                  onMouseDown={(e) => e.preventDefault()}
                                >
                                  {days.map((day) => (
                                    <div
                                      key={day}
                                      onClick={() => handleEditDaySelect(day)}
                                      className="px-3 py-2 hover:bg-[#F5EBE0] cursor-pointer text-[#5D4037] text-sm"
                                    >
                                      {day}
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        ) : (
                          <div className="grid grid-cols-3 gap-2">
                            <input
                              type="text"
                              value={petDetails[selectedPet?.id]?.rescueYear ? `${petDetails[selectedPet?.id]?.rescueYear}年` : ''}
                              readOnly
                              placeholder="年"
                              className="w-full px-3 py-3 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none text-sm text-center"
                            />
                            <input
                              type="text"
                              value={petDetails[selectedPet?.id]?.rescueMonth ? `${petDetails[selectedPet?.id]?.rescueMonth}月` : ''}
                              readOnly
                              placeholder="月"
                              className="w-full px-3 py-3 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none text-sm text-center"
                            />
                            <input
                              type="text"
                              value={petDetails[selectedPet?.id]?.rescueDay ? `${petDetails[selectedPet?.id]?.rescueDay}日` : ''}
                              readOnly
                              placeholder="日"
                              className="w-full px-3 py-3 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none text-sm text-center"
                            />
                          </div>
                        )}
                      </div>

                      {/* Rescue Contact */}
                      <div>
                        <label className="block text-sm text-gray-600 mb-2">救助人</label>
                        {isEditMode ? (
                          <div className="flex gap-2">
                            <div className="relative flex-1">
                              <input
                                type="text"
                                name="fosterId"
                                placeholder="救助联系人"
                                value={editContactSearchQuery}
                                onChange={handleEditContactSearch}
                                onFocus={() => setEditContactDropdownOpen(true)}
                                onBlur={(e) => {
                                  setTimeout(() => {
                                    setEditContactDropdownOpen(false);
                                  }, 200);
                                }}
                                className="w-full px-3 py-3 pr-8 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D4037] text-sm"
                              />
                              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                              </svg>
                              {editContactDropdownOpen && (
                                <div 
                                  className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-48 overflow-y-auto"
                                  onMouseDown={(e) => e.preventDefault()}
                                >
                                  {availableContacts.filter(contact =>
                                    contact.name.toLowerCase().includes(editContactSearchQuery.toLowerCase())
                                  ).map((contact) => (
                                    <div
                                      key={contact.id}
                                      onClick={() => handleEditContactSelect(contact.name)}
                                      className="px-4 py-2 hover:bg-[#F5EBE0] cursor-pointer text-[#5D4037]"
                                    >
                                      {contact.name}
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                            {editPetData.fosterId && (
                              <button
                                type="button"
                                onClick={() => {
                                  navigate('/contacts', { 
                                    state: { 
                                      selectedContact: editPetData.fosterId 
                                    } 
                                  });
                                }}
                                className="px-3 py-3 bg-white border-2 border-[#5D4037] text-[#5D4037] rounded-lg hover:bg-[#5D4037] hover:text-white transition-colors whitespace-nowrap text-sm font-medium"
                              >
                                查看
                              </button>
                            )}
                          </div>
                        ) : (
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={petDetails[selectedPet?.id]?.fosterName || ''}
                              readOnly
                              placeholder="救助人"
                              className="flex-1 px-3 py-3 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none text-sm"
                            />
                            {petDetails[selectedPet?.id]?.fosterId && (
                              <button
                                type="button"
                                onClick={() => {
                                  navigate('/contacts', { 
                                    state: { 
                                      selectedContact: petDetails[selectedPet?.id]?.fosterId
                                    } 
                                  });
                                }}
                                className="px-3 py-3 bg-white border-2 border-[#5D4037] text-[#5D4037] rounded-lg hover:bg-[#5D4037] hover:text-white transition-colors whitespace-nowrap text-sm font-medium"
                              >
                                查看
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Animal Status */}
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">动物状态</label>
                    {isEditMode ? (
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => setEditStatusDropdownOpen(!editStatusDropdownOpen)}
                          onBlur={(e) => {
                            setTimeout(() => {
                              setEditStatusDropdownOpen(false);
                            }, 200);
                          }}
                          className="w-full px-4 py-3 pr-10 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D4037] text-left text-gray-700"
                        >
                          {editPetData.status || '状态'}
                        </button>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                        </svg>
                        {editStatusDropdownOpen && (
                          <div 
                            className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg"
                            onMouseDown={(e) => e.preventDefault()}
                          >
                            {statusOptions.map((status, index) => (
                              <div
                                key={index}
                                onClick={() => handleEditStatusSelect(status)}
                                className="px-4 py-2 hover:bg-[#F5EBE0] cursor-pointer text-[#5D4037]"
                              >
                                {status}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <input
                        type="text"
                        value={petDetails[selectedPet?.id]?.status || ''}
                        readOnly
                        className="w-full px-4 py-3 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none"
                      />
                    )}
                  </div>

                  {/* description */}
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">备注</label>
                    <textarea
                      name="description"
                      rows="5"
                      value={isEditMode ? editPetData.description : (petDetails[selectedPet?.id]?.description || '')}
                      onChange={handleEditInputChange}
                      readOnly={!isEditMode}
                      className="w-full px-4 py-3 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D4037] resize-none"
                    ></textarea>
                  </div>

                  {/* Pet Image */}
                  <div>
                    {petDetails[selectedPet?.id]?.images && petDetails[selectedPet?.id]?.images.length > 0 ? (
                      <img
                        src={petDetails[selectedPet?.id].images[0]}
                        alt={selectedPet?.name}
                        className="w-full h-64 object-cover rounded-lg"
                        onError={(e) => {
                          e.target.src = 'https://placehold.co/600x400/F5EBE0/5D4037?text=No+Image';
                        }}
                      />
                    ) : (
                      <div className="w-full h-64 bg-[#F5EBE0] rounded-lg flex items-center justify-center">
                        <span className="text-4xl text-[#5D4037] font-bold">picture</span>
                      </div>
                    )}
                    
                    {/* Image Upload Button - Only show in edit mode */}
                    {isEditMode && (
                      <>
                        <input
                          type="file"
                          id="editImageUpload"
                          multiple
                          accept="image/*"
                          onChange={handleEditImageUpload}
                          className="hidden"
                        />
                        <label
                          htmlFor="editImageUpload"
                          className="mt-4 w-full px-6 py-3 border-2 border-[#5D4037] text-[#5D4037] rounded-full hover:bg-[#5D4037] hover:text-white transition-colors cursor-pointer flex items-center justify-center gap-2 font-semibold"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                          </svg>
                          更改图片
                        </label>
                        
                        {/* Display newly selected images */}
                        {editPetData.images && editPetData.images.length > 0 && (
                          <div className="mt-4 grid grid-cols-3 gap-3">
                            {editPetData.images.map((image, index) => (
                              <div key={index} className="relative group">
                                <img
                                  src={typeof image === 'string' ? image : URL.createObjectURL(image)}
                                  alt={`Preview ${index + 1}`}
                                  className="w-full h-24 object-cover rounded-lg"
                                />
                                <button
                                  type="button"
                                  onClick={() => handleRemoveEditImage(index)}
                                  className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                  ×
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </>
                    )}
                  </div>

                  {/* Update Button */}
                  <button
                    type="button"
                    onClick={handleEditClick}
                    className="w-full px-8 py-4 bg-[#5D4037] text-white rounded-full hover:bg-[#4E342E] transition-colors text-lg font-semibold"
                  >
                    {isEditMode ? '确认更改' : '更改信息'}
                  </button>
                </div>
              </>
            ) : (
              /* Add Pet Form */
              <>
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-2xl font-bold text-[#5D4037]">选择添加的动物：</h2>
                <div className="flex gap-3">
                  {typeOptions.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => handletypeSelect(type)}
                      className={`px-6 py-2 rounded-full text-lg font-semibold transition-colors ${
                        formData.type === type
                          ? 'bg-[#5D4037] text-white border-2 border-[#5D4037]'
                          : 'bg-white text-[#5D4037] border-2 border-[#5D4037] hover:bg-[#5D4037] hover:text-white'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
              <p className="text-sm text-gray-500">小动物信息填写</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name and Gender Input */}
              <div>
                <label className="block text-sm text-gray-600 mb-2">输入小动物姓名或代号</label>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="name"
                    placeholder="输入姓名或代号"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D4037]"
                  />
                  
                  {/* Gender Dropdown */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setIsGenderDropdownOpen(!isGenderDropdownOpen)}
                      onBlur={(e) => {
                        setTimeout(() => {
                          setIsGenderDropdownOpen(false);
                        }, 200);
                      }}
                      className="w-full px-4 py-3 pr-10 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D4037] text-left text-gray-700"
                    >
                      {formData.gender || '性别'}
                    </button>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                    </svg>
                    {isGenderDropdownOpen && (
                      <div 
                        className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg"
                        onMouseDown={(e) => e.preventDefault()}
                      >
                        {genderOptions.map((gender, index) => (
                          <div
                            key={index}
                            onClick={() => handleGenderSelect(gender)}
                            className="px-4 py-2 hover:bg-[#F5EBE0] cursor-pointer text-[#5D4037]"
                          >
                            {gender}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Age and Breed */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-600 mb-2">年龄（请输入数字）</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      name="age"
                      placeholder="年龄"
                      value={formData.age}
                      onChange={handleInputChange}
                      className="w-24 px-4 py-3 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D4037]"
                    />
                    <span className="text-2xl text-[#5D4037] font-medium">岁</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-2">品种</label>
                  <input
                    type="text"
                    name="breed"
                    placeholder="小猫小狗品种"
                    value={formData.breed}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D4037]"
                  />
                </div>
              </div>

              {/* Rescue Location - City, District, Specific Location */}
              <div>
                <label className="block text-sm text-gray-600 mb-2">救助位置</label>
                {/* City and District on first row */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  {/* City Dropdown */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setIsCityDropdownOpen(!isCityDropdownOpen)}
                      onBlur={(e) => {
                        setTimeout(() => {
                          setIsCityDropdownOpen(false);
                        }, 200);
                      }}
                      className="w-full px-4 py-3 pr-10 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D4037] text-left text-gray-700"
                    >
                      {formData.city || '城市'}
                    </button>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                    </svg>
                    {isCityDropdownOpen && (
                      <div 
                        className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-48 overflow-y-auto"
                        onMouseDown={(e) => e.preventDefault()}
                      >
                        {cities.map((city) => (
                          <div
                            key={city.id}
                            onClick={() => handleCitySelect(city.name)}
                            className="px-4 py-2 hover:bg-[#F5EBE0] cursor-pointer text-[#5D4037]"
                          >
                            {city.name}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* District Dropdown */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => formData.city && setIsDistrictDropdownOpen(!isDistrictDropdownOpen)}
                      onBlur={(e) => {
                        setTimeout(() => {
                          setIsDistrictDropdownOpen(false);
                        }, 200);
                      }}
                      disabled={!formData.city}
                      className="w-full px-4 py-3 pr-10 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D4037] text-left text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {formData.district || '区'}
                    </button>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                    </svg>
                    {isDistrictDropdownOpen && availableDistricts.length > 0 && (
                      <div 
                        className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-48 overflow-y-auto"
                        onMouseDown={(e) => e.preventDefault()}
                      >
                        {availableDistricts.map((district, index) => (
                          <div
                            key={index}
                            onClick={() => handleDistrictSelect(district)}
                            className="px-4 py-2 hover:bg-[#F5EBE0] cursor-pointer text-[#5D4037]"
                          >
                            {district}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Specific Location Input - Second row, full width */}
                <div>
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

              {/* Rescue Time and Rescue Contact */}
              <div>
                <label className="block text-sm text-gray-600 mb-2">其他信息</label>
                <div className="grid grid-cols-2 gap-4">
                  {/* Rescue Time - Year, Month, Day Dropdowns */}
                  <div className="grid grid-cols-3 gap-2">
                    {/* Year Dropdown */}
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setIsYearDropdownOpen(!isYearDropdownOpen)}
                        onBlur={(e) => {
                          setTimeout(() => {
                            setIsYearDropdownOpen(false);
                          }, 200);
                        }}
                        className="w-full px-3 py-3 pr-8 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D4037] text-left text-gray-700 text-sm"
                      >
                        {formData.rescueYear || '年'}
                      </button>
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                      </svg>
                      {isYearDropdownOpen && (
                        <div 
                          className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-48 overflow-y-auto"
                          onMouseDown={(e) => e.preventDefault()}
                        >
                          {years.map((year) => (
                            <div
                              key={year}
                              onClick={() => handleYearSelect(year)}
                              className="px-3 py-2 hover:bg-[#F5EBE0] cursor-pointer text-[#5D4037] text-sm"
                            >
                              {year}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Month Dropdown */}
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setIsMonthDropdownOpen(!isMonthDropdownOpen)}
                        onBlur={(e) => {
                          setTimeout(() => {
                            setIsMonthDropdownOpen(false);
                          }, 200);
                        }}
                        className="w-full px-3 py-3 pr-8 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D4037] text-left text-gray-700 text-sm"
                      >
                        {formData.rescueMonth || '月'}
                      </button>
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                      </svg>
                      {isMonthDropdownOpen && (
                        <div 
                          className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-48 overflow-y-auto"
                          onMouseDown={(e) => e.preventDefault()}
                        >
                          {months.map((month) => (
                            <div
                              key={month}
                              onClick={() => handleMonthSelect(month)}
                              className="px-3 py-2 hover:bg-[#F5EBE0] cursor-pointer text-[#5D4037] text-sm"
                            >
                              {month}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Day Dropdown */}
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setIsDayDropdownOpen(!isDayDropdownOpen)}
                        onBlur={(e) => {
                          setTimeout(() => {
                            setIsDayDropdownOpen(false);
                          }, 200);
                        }}
                        className="w-full px-3 py-3 pr-8 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D4037] text-left text-gray-700 text-sm"
                      >
                        {formData.rescueDay || '日'}
                      </button>
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                      </svg>
                      {isDayDropdownOpen && (
                        <div 
                          className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-48 overflow-y-auto"
                          onMouseDown={(e) => e.preventDefault()}
                        >
                          {days.map((day) => (
                            <div
                              key={day}
                              onClick={() => handleDaySelect(day)}
                              className="px-3 py-2 hover:bg-[#F5EBE0] cursor-pointer text-[#5D4037] text-sm"
                            >
                              {day}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Rescue Contact Dropdown with View Button */}
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <input
                        type="text"
                        name="fosterId"
                        placeholder="救助联系人"
                        value={contactSearchQuery}
                        onChange={handleContactSearch}
                        onFocus={() => setIsContactDropdownOpen(true)}
                        onBlur={(e) => {
                          // Delay closing to allow click events to register
                          setTimeout(() => {
                            setIsContactDropdownOpen(false);
                          }, 200);
                        }}
                        className="w-full px-4 py-3 pr-10 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D4037]"
                      />
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                      </svg>
                      {isContactDropdownOpen && filteredContacts.length > 0 && (
                        <div 
                          className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-48 overflow-y-auto"
                          onMouseDown={(e) => e.preventDefault()} // Prevent input blur when clicking dropdown
                        >
                          {filteredContacts.map((contact) => (
                            <div
                              key={contact.id}
                              onClick={() => handleContactSelect(contact.name)}
                              className="px-4 py-2 hover:bg-[#F5EBE0] cursor-pointer text-[#5D4037]"
                            >
                              {contact.name}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    {/* View Button - Only show if contact exists */}
                    {formData.fosterId && (
                      <button
                        type="button"
                        onClick={() => {
                          // Navigate to contacts page with the selected contact name
                          navigate('/contacts', { 
                            state: { 
                              selectedContact: formData.fosterId 
                            } 
                          });
                        }}
                        className="px-4 py-3 bg-white border-2 border-[#5D4037] text-[#5D4037] rounded-lg hover:bg-[#5D4037] hover:text-white transition-colors whitespace-nowrap text-sm font-medium"
                      >
                        查看
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Status Dropdown */}
              <div>
                <label className="block text-sm text-gray-600 mb-2">状态</label>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setIsStatusDropdownOpen(!isStatusDropdownOpen)}
                    onBlur={(e) => {
                      setTimeout(() => {
                        setIsStatusDropdownOpen(false);
                      }, 200);
                    }}
                    className="w-full px-4 py-3 pr-10 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D4037] text-left text-gray-700"
                  >
                    {formData.status || '未被领养'}
                  </button>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                  </svg>
                  {isStatusDropdownOpen && (
                    <div 
                      className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg"
                      onMouseDown={(e) => e.preventDefault()}
                    >
                      {statusOptions.map((status, index) => (
                        <div
                          key={index}
                          onClick={() => handleStatusSelect(status)}
                          className="px-4 py-2 hover:bg-[#F5EBE0] cursor-pointer text-[#5D4037]"
                        >
                          {status}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* description */}
              <div>
                <label className="block text-sm text-gray-600 mb-2">备注</label>
                <textarea
                  name="description"
                  rows="3"
                  placeholder="请输入对于小动物的描述和备注"
                  value={formData.description}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-[#F5EBE0] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D4037] resize-none"
                ></textarea>
              </div>

              {/* Image Upload */}
              <div>
                <input
                  type="file"
                  id="imageUpload"
                  multiple
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <label
                  htmlFor="imageUpload"
                  className="w-full px-6 py-3 border-2 border-[#5D4037] text-[#5D4037] rounded-full hover:bg-[#5D4037] hover:text-white transition-colors cursor-pointer flex items-center justify-center gap-2 font-semibold"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                  </svg>
                  添加图片
                </label>
                
                {/* Display selected images */}
                {selectedImages.length > 0 && (
                  <div className="mt-4 grid grid-cols-3 gap-3">
                    {selectedImages.map((image, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={URL.createObjectURL(image)}
                          alt={`Preview ${index + 1}`}
                          className="w-full h-24 object-cover rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(index)}
                          className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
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
            <p className="hover:text-gray-300 cursor-pointer">陪注爱宠的故事</p>
            <p className="hover:text-gray-300 cursor-pointer">增加猫爱宠</p>
            <p className="hover:text-gray-300 cursor-pointer">活动联系</p>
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

export default Addpet;