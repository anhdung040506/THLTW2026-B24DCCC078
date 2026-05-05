export default [
	{
		path: '/user',
		layout: false,
		routes: [
			{
				path: '/user/login',
				layout: false,
				name: 'login',
				component: './user/Login',
			},
			{
				path: '/user',
				redirect: '/user/login',
			},
		],
	},

	
	{
		path: '/dashboard',
		name: 'Dashboard',
		component: './TrangChu',
		icon: 'HomeOutlined',
	},
	{
		path: '/gioi-thieu',
		name: 'About',
		component: './TienIch/GioiThieu',
		hideInMenu: true,
	},
	{
		path: '/random-user',
		name: 'RandomUser',
		component: './RandomUser',
		icon: 'ArrowsAltOutlined',
	},
	{
		path: '/todo-list',
		name: 'TodoList',
		icon: 'OrderedListOutlined',
		component: './TodoList',
	},
	{
		path: '/bai1',
		name: 'Bai1',
		icon: 'ShoppingOutlined',
		component: './Bai1',
	},
	{
		path: '/bai2',
		name: 'Bai2',
		icon: 'ShoppingCartOutlined',
		component: './Bai2',
	},
	{
		path: '/guess-number',
		name: 'Thực hành bài 1',
		icon: 'NumberOutlined', 
		component: '@/pages/TH01/index'
	},
	


	{
		path: '/notification',
		routes: [
			{
				path: './subscribe',
				exact: true,
				component: './ThongBao/Subscribe',
			},
			{
				path: './check',
				exact: true,
				component: './ThongBao/Check',
			},
			{
				path: './',
				exact: true,
				component: './ThongBao/NotifOneSignal',
			},
		],
		layout: false,
		hideInMenu: true,
	},
	{
		path: '/',
	},
	{
		path: '/403',
		component: './exception/403/403Page',
		layout: false,
	},
	{
		path: '/hold-on',
		component: './exception/DangCapNhat',
		layout: false,
	},
	{
		path: '/bai1-th02',
		name: 'Bài 1 TH02',
		component: './TH02/Bai1',
	  },
	{
		path: '/bai2-th02',
		name: 'Bài 2 TH02',
		component: './TH02/Bai2',
	  },
	
	  {
		path: '/th03',
		name: 'TH03',
		component: './TH03/index', 
		routes: [
		  {
			path: '/th03/nhan-vien',
			name: 'Nhân viên',
			component: './TH03/NhanVien/index',
		  },
		  {
			path: '/th03/dich-vu',
			name: 'Dịch vụ',
			component: './TH03/DichVu/index',
		  },
		  {
			path: '/th03/lich-hen',
			name: 'Lịch hẹn',
			component: './TH03/LichHen/index',
		  },
		  {
			path: '/th03/danh-gia',
			name: 'Đánh giá',
			component: './TH03/DanhGia/index',
		  },
		],
	  },
	  {
		path: '/th04',
		name: 'TH04',
		component: './TH04/index',
	  },
	  {
		path: '/th05',
		name: 'TH05',
		component: './TH05/index'
	  },
	  {
		path: '/th06',
		name: 'TH06',
		component: './TH06/index',
	  },
		{
		  path: "/",
		  redirect: "/ktgk",
		},
		{
		  path: "/ktgk",
		  name: "Quản lý khóa học",
		  component: "@/pages/KTGK",
		},
		{
			path: '/th07',
			name: 'TH07',
			component: './TH07/index',
		  },
		  {
			path: '/th08',
			name: 'TH08',
			component: './TH08/index',
		  },
		  {
			path: '/th09',
			name: 'TH09',
			component: './TH09/index',
		  },
	{
		component: './exception/404',
	},
];