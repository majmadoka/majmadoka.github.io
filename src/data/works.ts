export interface OpenWork {
  name: string;
  href: string;
  description: string;
}

export const OPEN_WORKS: OpenWork[] = [
  {
    name: 'madoka-forecast',
    href: 'https://github.com/majmadoka/madoka-forecast',
    description:
      '自己写的一个概率预测小工具，会在 Metaculus 上查查天气、市场和公开统计数据，试着对还没发生的事给个判断，等结果揭晓后再回头复盘。',
  },
  {
    name: 'madoka',
    href: 'https://github.com/majmadoka/madoka',
    description:
      '用 Rust 写的个人后台程序，管着我平时的多平台消息、隔离沙箱和长期记忆。',
  },
  {
    name: 'Brouwer 恒重码纪录',
    href: 'https://www.win.tue.nl/~aeb/codes/Andw.html',
    description:
      '在组合数学的恒重码世界纪录表里，留下的四条以 Kaname Madoka 署名的纪录。',
  },
];
