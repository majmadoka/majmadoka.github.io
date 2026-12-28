import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { PANEL_TRANSITION, TAB_SPRING } from '@/lib/motion';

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
    desc: '颜料匠迪斯巴赫缺了碳酸钾，向隔壁炼金术士借了一批便宜碱料，没想到原料沾了蒸馏牛血制成的动物油。本来想沉淀出红色，烧瓶里却意外冒出人类第一种大规模人工合成的深蓝颜料。',
  },
  {
    id: 'nagasaki',
    label: '1824 长崎',
    title: '商船把「贝罗蓝」运成了普通版画用得起的颜料',
    desc: '柏林蓝漂洋过海到了锁国时期的长崎港，江户人把 Berlin-ai 念歪成了 bero-ai（贝罗蓝）。1824 到 1828 年间，荷兰与中国商船大举进口，价格一路跳水，终于取代了极其怕晒的鸭跖草蓝纸。',
  },
  {
    id: 'edo',
    label: '1831 江户',
    title: '七十岁的葛饰北斋用它印出了《神奈川冲浪里》',
    desc: '1829 年溪斋英泉率先用纯蓝印出扇面画，在江户掀起蓝摺绘热潮。两年后，七十岁的葛饰北斋趁着这股风，靠贝罗蓝发色浓、耐晒又容易加水晕染的特点，刻出了《富岳三十六景》。',
  },
  {
    id: 'paris',
    label: '1870s 巴黎',
    title: '浮世绘回流巴黎，反过来影响了印象派',
    desc: '日本开国后，这批蘸着柏林蓝印出来的木刻版画漂回欧洲，在巴黎掀起日本主义热潮。莫奈、梵高、德加，甚至德彪西的《大海》，都在这抹绕行地球一圈的蓝色里找到了灵感。',
  },
  {
    id: 'clinic',
    label: '现代 核医学',
    title: '在医院里替核辐射患者排毒',
    desc: '普鲁士蓝的微观骨架里布满大小刚好的立方空腔。做成医用口服药（Radiogardase）吃进肚子后，它不进入血液，而是在肠道里像笼子一样把放射性铯-137 和重金属铊牢牢卡住，直接排出体外。',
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
              className={`relative -mb-px cursor-pointer border-0 bg-transparent px-0 pb-2 text-xs transition-colors ${
                selected ? 'font-medium text-ink' : 'text-faint hover:text-ink'
              }`}
            >
              {stop.label}
              {selected ? (
                <motion.span
                  layoutId="prussian-tab-underline"
                  transition={TAB_SPRING}
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-accent"
                />
              ) : null}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -3 }}
          transition={PANEL_TRANSITION}
        >
          <p className="m-0 mb-1.5 text-sm font-semibold text-ink">
            {current.title}
          </p>
          <p className="m-0 text-sm leading-relaxed text-muted">
            {current.desc}
          </p>
        </motion.div>
      </AnimatePresence>
    </figure>
  );
};
