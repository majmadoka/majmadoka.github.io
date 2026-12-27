import { useState } from 'react';

interface StopItem {
  id: string;
  label: string;
  title: string;
  desc: string;
}

const STOPS: StopItem[] = [
  {
    id: 'berlin',
    label: '1706 柏林',
    title: '想调一瓶胭脂红，结果烧瓶里沉出了深蓝',
    desc: '颜料匠 Johann Jacob Diesbach 缺了碳酸钾，向炼金术士 Johann Conrad Dippel 借来一批便宜碱料——不料原料被蒸馏牛血制成的「动物油」污染，带入了含氮与铁的化合物。烧瓶没有沉出红色，反而诞生了人类第一种大规模人工合成现代颜料。',
  },
  {
    id: 'nagasaki',
    label: '1824 长崎',
    title: '荷中商船把「贝罗蓝」的价格打到了平民区间',
    desc: '柏林蓝漂洋过海抵达锁国时期的长崎港，被江户人念成 bero-ai（ベロ藍）。根据艺术史家 Henry D. Smith II 考证，1824–1828 年间荷、中商船大举进口使价格断崖下跌，终于取代了娇气易褪色的鸭跖草蓝纸 aigami。',
  },
  {
    id: 'edo',
    label: '1831 江户',
    title: '七十岁的葛饰北斋，接住了化学送来的海浪',
    desc: '1829 年溪斋英泉点燃纯蓝版画「蓝摺绘」狂潮；两年后，七十岁的葛饰北斋借 bero-ai 极高的饱和度、耐晒性与顺滑晕染（bokashi），印出了《富岳三十六景》与举世闻名的《神奈川冲浪里》。',
  },
  {
    id: 'paris',
    label: '1870s 巴黎',
    title: '一百年后的欧亚色彩回旋镖',
    desc: '日本开国后，蘸着普鲁士蓝印出的浮世绘大量回流欧洲，在巴黎引爆日本主义（Japonisme）风暴。莫奈、梵高、德加乃至德彪西的《大海》，都在这抹绕行地球一圈的蓝里找到了新的语言。',
  },
  {
    id: 'clinic',
    label: '现代 核医学',
    title: '把放射性铯-137 关进蓝色晶格牢笼',
    desc: '不溶性普鲁士蓝的多孔立方配位晶格空腔，尺寸恰好吻合 Cs⁺ 与 Tl⁺ 阳离子。作为口服辐射解毒剂（Radiogardase），它不入血、在肠道通过离子交换锁死放射性铯与铊并排出体外，将致命风险关进笼中带走。',
  },
];

export const PrussianTimeline = () => {
  const [activeId, setActiveId] = useState<string>('berlin');
  const current = STOPS.find((s) => s.id === activeId) ?? STOPS[0];

  return (
    <figure className="my-9 border-y border-line py-5">
      <div
        className="mb-4 flex flex-wrap gap-x-5 gap-y-2 border-b border-line"
        role="tablist"
        aria-label="普鲁士蓝时间线"
      >
        {STOPS.map((stop) => {
          const selected = stop.id === current.id;
          return (
            <button
              key={stop.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveId(stop.id)}
              className={`-mb-px cursor-pointer border-0 border-b-2 bg-transparent px-0 pb-2 text-xs transition-colors ${
                selected
                  ? 'border-accent font-medium text-ink'
                  : 'border-transparent text-faint hover:text-ink'
              }`}
            >
              {stop.label}
            </button>
          );
        })}
      </div>

      <p className="m-0 mb-1.5 text-sm font-semibold text-ink">
        {current.title}
      </p>
      <p className="m-0 text-sm leading-relaxed text-muted">{current.desc}</p>
    </figure>
  );
};
