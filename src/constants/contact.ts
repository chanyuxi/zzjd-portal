const phone = '150-1311-5957'

export const contact = {
  addresses: [
    { address: '广州市番禺区南村镇万惠一路134号1-4层全栋', name: '南村' },
    { address: '广州市番禺区钟村街汉兴东路83号', name: '钟村' },
    { address: '广州市番禺区石壁街博隽商务园3栋110铺', name: '石壁' },
  ],
  email: '937382663@qq.com',
  phone,
  tel: 'tel:+86' + phone.replaceAll('-', ''),
} as const
