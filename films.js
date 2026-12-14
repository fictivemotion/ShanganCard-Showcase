const films=[
  {
    "name": "闪念上岸 · 主宣传片",
    "f": "media/00.mp4",
    "d": 84,
    "c": [
      [
        0,
        "闪念上岸"
      ],
      [
        5.9,
        "闪卡复习"
      ],
      [
        18.25,
        "画布整理"
      ],
      [
        26.3,
        "AI 改写与解惑"
      ],
      [
        31.9,
        "刷题与题本"
      ],
      [
        48.1,
        "整卷核对"
      ],
      [
        53.7,
        "申论研读"
      ],
      [
        61,
        "语音播客"
      ],
      [
        64.3,
        "日程与复盘"
      ],
      [
        74.85,
        "多端学习"
      ]
    ]
  },
  {
    "name": "思维画布",
    "f": "media/01.mp4",
    "d": 36,
    "c": [
      [
        2,
        "新建与保存"
      ],
      [
        6.5,
        "拖动与排序"
      ],
      [
        11,
        "多卡互联"
      ],
      [
        13.2,
        "多卡总结"
      ],
      [
        15.8,
        "AI 优化"
      ],
      [
        21.55,
        "左右布局"
      ],
      [
        24.75,
        "紧凑间距"
      ],
      [
        27,
        "全览、随行与缩略"
      ]
    ]
  },
  {
    "name": "闪卡复习",
    "f": "media/02.mp4",
    "d": 36,
    "c": [
      [
        1.9,
        "选择模块"
      ],
      [
        6,
        "翻面"
      ],
      [
        9.95,
        "填空作答"
      ],
      [
        15.65,
        "卡片列表"
      ],
      [
        19.75,
        "上一张与下一张"
      ],
      [
        23.35,
        "滑动评分"
      ],
      [
        30.75,
        "复习排期"
      ]
    ]
  },
  {
    "name": "日程与复盘",
    "f": "media/03.mp4",
    "d": 38,
    "c": [
      [
        2,
        "调整计划"
      ],
      [
        6.75,
        "番茄钟与声景"
      ],
      [
        12.65,
        "专注时间记录"
      ],
      [
        19.35,
        "录入成绩"
      ],
      [
        23.95,
        "每周概览"
      ],
      [
        27.65,
        "预测得分"
      ],
      [
        30.15,
        "能力与用时"
      ]
    ]
  },
  {
    "name": "沉浸刷题与电子题本",
    "f": "media/04.mp4",
    "d": 42,
    "c": [
      [
        2,
        "沉浸刷题"
      ],
      [
        5,
        "手写演算"
      ],
      [
        8.45,
        "核对解析"
      ],
      [
        14.8,
        "本轮统计"
      ],
      [
        18.95,
        "电子题本"
      ],
      [
        21.05,
        "正计时"
      ],
      [
        23,
        "卷面圈画"
      ],
      [
        29.95,
        "错题问答"
      ],
      [
        34.15,
        "倒计时与单题限时"
      ]
    ]
  },
  {
    "name": "AI 解惑",
    "f": "media/05.mp4",
    "d": 38,
    "c": [
      [
        1.9,
        "解惑入口"
      ],
      [
        4.4,
        "选择知识库"
      ],
      [
        7.1,
        "提问"
      ],
      [
        10.45,
        "错题模式"
      ],
      [
        18.7,
        "圈画题干"
      ],
      [
        20.4,
        "按题号追问"
      ],
      [
        25.5,
        "画布问答"
      ],
      [
        29.95,
        "AI 排版"
      ],
      [
        32.75,
        "画布汇总"
      ]
    ]
  },
  {
    "name": "闪念上岸 · 竖屏版",
    "f": "media/06.mp4",
    "d": 34,
    "c": [
      [
        2.25,
        "闪卡"
      ],
      [
        6.95,
        "画布"
      ],
      [
        9.45,
        "解惑"
      ],
      [
        12.05,
        "刷题"
      ],
      [
        15.65,
        "题本"
      ],
      [
        18.55,
        "申论"
      ],
      [
        21.15,
        "专注"
      ],
      [
        23.7,
        "统计"
      ],
      [
        26.25,
        "多端"
      ]
    ]
  }
];
const el=selector=>document.querySelector(selector);
const video=el('video'),nav=el('nav'),steps=el('.steps'),start=el('#play');
let index=0,queued=0,requested=0;
const stamp=d=>Math.floor(d/60)+':'+String(Math.floor(d)%60).padStart(2,'0');
function highlight(){
 let active=-1;films[index].c.forEach(([time],n)=>{if(video.currentTime+.04>=time)active=n});
 Array.from(steps.children).forEach((a,n)=>a.setAttribute('aria-current',n===active));
}
function play(t=0){
 queued=t;video.controls=true;start.hidden=true;video.classList.add('live');
 if(video.readyState>=1){video.currentTime=t;queued=0}
 video.play().catch(e=>{if(e.name!=='AbortError'&&video.paused){start.hidden=false;el('#error').hidden=false}})
}
function select(i,autoplay=false,t=0){
 index=i;const film=films[i];
 video.pause();requested=t;queued=0;video.controls=false;start.hidden=false;el('#error').hidden=true;
 video.className=i===6?'portrait':'';
 video.poster='images/'+i+'.jpg';video.src=film.f;video.load();
 video.setAttribute('aria-label',film.name);
 start.setAttribute('aria-label','播放'+film.name);
 el('h1').textContent=film.name;
 el('#download').href=film.f;el('#download').download=film.name+'.mp4';
 Array.from(nav.children).forEach((b,n)=>b.setAttribute('aria-current',i===n));
 steps.replaceChildren();
 film.c.forEach(([time,label])=>{
   const a=document.createElement('button');a.innerHTML='<time>'+stamp(time)+'</time>'+label;
   a.onclick=()=>{play(time+.02);link(i,time)};steps.append(a)
 });
 highlight();if(autoplay)play(t);
}
function link(i,t=0){try{history.replaceState(null,'','?film='+i+(t?'&t='+t:''))}catch{}}
films.forEach((f,i)=>{
 const btn=document.createElement('button');
 btn.innerHTML='<img alt="" src="images/'+i+'.jpg"><div><b>'+f.name+'</b><span>'+stamp(f.d)+'　'+(i===6?'竖屏':'横屏')+'</span></div>';
 btn.onclick=()=>{select(i,true);link(i);if(innerWidth<981)window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})};nav.append(btn);
});
video.addEventListener('loadedmetadata',()=>{if(queued){video.currentTime=queued;queued=0}});
video.addEventListener('timeupdate',highlight);
video.addEventListener('error',()=>{el('#error').hidden=false});
start.onclick=()=>play(requested);
const params=new URLSearchParams(location.search);
const id=Number(params.get('film')),initial=Number.isInteger(id)&&films[id]?id:0;
select(initial,false,Math.max(0,Math.min(Number(params.get('t'))||0,films[initial].d-.1)));
