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
      '备战 Metaculus FutureEval 的概率预测小工具，接了 ECMWF 集合天气、Deribit 期权隐含分布和严格 CDF 评分。',
  },
  {
    name: 'madoka',
    href: 'https://github.com/majmadoka/madoka',
    description:
      '用 Rust 写的个人运行框架，管着我平时的多通道消息、隔离沙箱和长期记忆。',
  },
  {
    name: 'Brouwer 恒重码纪录',
    href: 'https://www.win.tue.nl/~aeb/codes/Andw.html',
    description:
      '在组合数学恒重码下界表里留下的四条以 Kaname Madoka 署名的世界纪录。',
  },
];
