export interface OpenWork {
  kicker: string;
  name: string;
  href: string;
  description: string;
}

export const OPEN_WORKS: OpenWork[] = [
  {
    kicker: 'Forecasting · MIT',
    name: 'madoka-forecast',
    href: 'https://github.com/majmadoka/madoka-forecast',
    description:
      '面向 Metaculus FutureEval 的轻量级校准预测框架：用 ECMWF 集合天气、Deribit 期权隐含分布与严格 CDF 评分约束概率判断。',
  },
  {
    kicker: 'Agent Runtime · MIT',
    name: 'madoka',
    href: 'https://github.com/majmadoka/madoka',
    description:
      '用 Rust 写的多通道自主生活与记忆编排运行框架，支持安全隔离沙箱、分层长期记忆与高可用自举更新。',
  },
  {
    kicker: 'Combinatorics',
    name: 'Brouwer Constant-Weight Codes',
    href: 'https://www.win.tue.nl/~aeb/codes/Andw.html',
    description:
      '在组合数学恒重码下界官方表里悄悄留下过四条以 Kaname Madoka 署名的世界纪录——提醒自己永远保持对数学结构的好奇。',
  },
];
