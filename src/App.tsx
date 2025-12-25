import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Sparkles, RefreshCcw, Share2, Heart, ShieldAlert, ArrowRight, X, Camera, Image as ImageIcon, Loader2, Volume2, VolumeX } from 'lucide-react';

// --- Configuration ---

const PRODUCT_LINK = "http://bit.ly/44BWEKV";

// 🔑 API Key (已改為讀取 .env 環境變數，更安全)
const apiKey = import.meta.env.VITE_GOOGLE_API_KEY || ""; 

// 🎵【背景音樂設定】
// 請確認 public 資料夾內有此檔案
const BACKGROUND_MUSIC_URL = "/Yehezkel Raz.mp3";

// 🖼️【圖片備份區】
const CRYSTAL_IMAGES: Record<string, string> = {
  Yellow: "https://i.postimg.cc/XvZYhjb0/huang-shui-jing.png",
  Pink: "https://i.postimg.cc/7Yg7sNNS/fen-jing.png",
  Red: "https://i.postimg.cc/6qK6yCGV/hong-shui-jing.png",
  Purple: "https://i.postimg.cc/yY5htdqD/zi-shui-jing.png",
  Green: "https://i.postimg.cc/kgsS9Xzt/lu-shui-jing.png",
  Blue: "https://i.postimg.cc/rFC0Cw8N/lan-shui-jing.png",
  Black: "https://i.postimg.cc/MHBR80JS/hei-shui-jing.png"
};

// 🎨【3D 水晶顏色定義】
const CRYSTAL_COLORS: Record<string, number> = {
  Yellow: 0xffd700, 
  Pink: 0xff69b4,   
  Red: 0xff4444,    
  Purple: 0x9d00ff, 
  Green: 0x4ade80,  
  Blue: 0x00ffff,   
  Black: 0x444444   
};

type ResultType = 'Yellow' | 'Pink' | 'Red' | 'Purple' | 'Green' | 'Blue' | 'Black';

interface CrystalResult {
  id: ResultType;
  name: string;
  title: string;
  colorCode: string; 
  gradient: string;
  bgGradient: string;
  shadow: string; 
  keywords: string[];
  soulScan: string;
  prescription: string;
  ctaText: string;
  soulmates: ResultType[];
  nemesis: ResultType;
}

const RESULTS: Record<ResultType, CrystalResult> = {
  Yellow: {
    id: 'Yellow',
    name: '黃水晶',
    title: '太陽之子',
    colorCode: 'text-yellow-400',
    gradient: 'from-yellow-300 via-amber-400 to-orange-500',
    bgGradient: 'from-amber-900/40 via-purple-900/40 to-slate-900',
    shadow: 'shadow-yellow-500/50',
    keywords: ['#天生C位', '#這局我買單', '#微笑憂鬱'],
    soulScan: '你就像正午的太陽，習慣照亮別人，讓人覺得可靠又溫暖。但很少人發現，一直發光的你也快沒電了。你渴望財富與成功，不是為了虛榮，而是為了更有能力照顧身邊的人。',
    prescription: '市面上的招財飾品充滿了別人的雜念。太陽之子啊，你需要的是一場專注的儀式。透過親自手作（DIY），將你對未來的企圖心，一顆顆串進黃水晶裡。只有你親手打的結，才能鎖住只進不出的財庫。',
    ctaText: '啟動我的太陽財庫',
    soulmates: ['Red', 'Green'],
    nemesis: 'Purple'
  },
  Pink: {
    id: 'Pink',
    name: '粉紅水晶',
    title: '愛神練習生',
    colorCode: 'text-pink-300',
    gradient: 'from-pink-200 via-pink-400 to-rose-500',
    bgGradient: 'from-rose-900/40 via-slate-900 to-slate-900',
    shadow: 'shadow-pink-500/50',
    keywords: ['#戀愛腦無罪', '#淚點極低', '#第六感雷達'],
    soulScan: '你的內心柔軟如棉花糖，對於別人的情緒變化異常敏感。你不是傻，你是選擇善良。但最近的你，是否因為太在意別人的眼光，而忘記了多愛自己一點？',
    prescription: '愛不能將就，能量也是。機器生產的粉晶是冰冷的，唯有透過你的雙手溫度去溫熱它，才能啟動桃花磁場。這不是一條手鍊，這是你與宇宙簽訂的「被愛契約」。',
    ctaText: '編織我的專屬桃花',
    soulmates: ['Blue', 'Yellow'],
    nemesis: 'Black'
  },
  Red: {
    id: 'Red',
    name: '紅水晶',
    title: '赤色戰士',
    colorCode: 'text-red-500',
    gradient: 'from-red-500 via-red-600 to-rose-900',
    bgGradient: 'from-red-950/50 via-slate-900 to-black',
    shadow: 'shadow-red-600/60',
    keywords: ['#行動派', '#直球對決', '#休息是浪費時間'],
    soulScan: '你的字典裡沒有「放棄」，只有「再試一次」。你的熱情像火，但最近這把火似乎燒得太旺，讓你感到焦慮且精疲力盡。你需要找回控制火焰的能力。',
    prescription: '你的能量太強，普通飾品承載不住。你需要透過 DIY 手作的過程，進行一場動態冥想，將你的躁動轉化為穩定的行動力。親手串起紅水晶，讓它成為你戰場上最堅強的後盾。',
    ctaText: '鍛造我的戰鬥護符',
    soulmates: ['Yellow', 'Black'],
    nemesis: 'Blue'
  },
  Purple: {
    id: 'Purple',
    name: '紫水晶',
    title: '靈性導師',
    colorCode: 'text-purple-300',
    gradient: 'from-purple-300 via-purple-500 to-indigo-800',
    bgGradient: 'from-indigo-950/60 via-purple-950/40 to-black',
    shadow: 'shadow-purple-500/60',
    keywords: ['#人間清醒', '#社恐患者', '#深夜哲學家'],
    soulScan: '你常覺得自己跟這個世界格格不入，比起熱鬧的派對，你更喜歡一個人的深夜。你的直覺準得可怕，但過度運轉的大腦讓你經常失眠。你需要一場深層的腦內排毒。',
    prescription: '智慧需要沈澱。現成的手鍊無法安撫你複雜的思緒。試著在手作串珠的重複動作中，讓大腦放空。那不是在做手工，那是將紫水晶調頻至你的靈魂頻率，讓它成為你的安眠曲。',
    ctaText: '開啟智慧之眼',
    soulmates: ['Blue', 'Black'],
    nemesis: 'Yellow'
  },
  Green: {
    id: 'Green',
    name: '綠水晶',
    title: '森林祭司',
    colorCode: 'text-emerald-300',
    gradient: 'from-emerald-300 via-green-500 to-teal-800',
    bgGradient: 'from-emerald-950/50 via-slate-900 to-black',
    shadow: 'shadow-emerald-500/50',
    keywords: ['#和平主義', '#佛系理財', '#植物系人格'],
    soulScan: '你就像森林裡的樹，默默成長，不爭不搶，但根基深厚。你追求的是事業與生活的平衡，但最近是否覺得生活有點失衡，付出與收穫不成正比？',
    prescription: '事業的正財運，需要像種樹一樣親手耕耘。別人的手鍊帶不來你的豐收。透過 DIY，將每一顆綠水晶當作種子種在手腕上，讓你的事業隨著你的手作意念，發芽壯大。',
    ctaText: '種下正財種子',
    soulmates: ['Pink', 'Black'],
    nemesis: 'Red'
  },
  Blue: {
    id: 'Blue',
    name: '藍水晶',
    title: '深海詩人',
    colorCode: 'text-cyan-300',
    gradient: 'from-cyan-200 via-sky-500 to-blue-800',
    bgGradient: 'from-sky-950/50 via-slate-900 to-black',
    shadow: 'shadow-sky-500/50',
    keywords: ['#熱愛自由', '#說話藝術', '#情緒海綿'],
    soulScan: '你的靈魂是流動的水，討厭被框架束縛。你很有想法，但有時會覺得詞不達意，或者沒有人真正聽懂你。你的喉輪卡住了，你需要流動的力量。',
    prescription: '語言是力量，手作也是。在串珠的過程中，將你想說卻說不出口的話語意念注入。這條藍水晶手鍊不只是飾品，它是你的隨身麥克風，讓全世界都能聽懂你的聲音。',
    ctaText: '找回自由頻率',
    soulmates: ['Purple', 'Pink'],
    nemesis: 'Red'
  },
  Black: {
    id: 'Black',
    name: '黑水晶',
    title: '暗夜騎士',
    colorCode: 'text-slate-300',
    gradient: 'from-gray-400 via-gray-700 to-black',
    bgGradient: 'from-gray-900 via-slate-950 to-black',
    shadow: 'shadow-gray-500/40',
    keywords: ['#外冷內熱', '#防禦力點滿', '#細節控'],
    soulScan: '你看似冷漠，其實是最深情的守護者。你很敏感，容易吸收周遭的負能量，所以習慣穿上黑色的盔甲。你不是難搞，你只是需要安全感。',
    prescription: '防護罩必須量身定做。市售的黑曜石沾染了太多雜氣。透過你的雙手親自篩選每一顆珠子，這份堅定的意念將構築成最強大的防禦網，替你擋掉所有小人與爛事。',
    ctaText: '打造防小人結界',
    soulmates: ['Red', 'Green'],
    nemesis: 'Pink'
  }
};

interface Question {
  id: number;
  text: string;
  options: { text: string; scores: Partial<Record<ResultType, number>> }[];
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "閉上眼，想像你正漂浮在一片無重力的宇宙，遠方傳來一種聲音，你覺得那是？",
    options: [
      { text: "低沈穩定的鯨魚鳴叫", scores: { Black: 2, Blue: 1 } },
      { text: "清脆悅耳的風鈴聲", scores: { Pink: 2, Green: 1 } },
      { text: "燃燒木材的劈啪聲", scores: { Red: 2, Yellow: 1 } },
      { text: "神秘空靈的豎琴聲", scores: { Purple: 2 } }
    ]
  },
  {
    id: 2,
    text: "走進心靈的博物館，正中央放著一面名為「遺憾」的鏡子，鏡中的你表情是？",
    options: [
      { text: "倔強不服輸的眼神", scores: { Red: 2, Yellow: 1 } },
      { text: "溫柔卻帶著淚光", scores: { Pink: 2, Green: 1 } },
      { text: "面無表情的冷漠", scores: { Black: 2, Purple: 1 } },
      { text: "眉頭深鎖的焦慮", scores: { Blue: 2 } }
    ]
  },
  {
    id: 3,
    text: "如果你的靈魂需要一種「燃料」才能繼續發光，那會是？",
    options: [
      { text: "毫無保留的愛與被愛", scores: { Pink: 2 } },
      { text: "眾人的掌聲與認可", scores: { Yellow: 2, Red: 1 } },
      { text: "絕對的安靜與獨處", scores: { Purple: 2, Black: 1 } },
      { text: "自由不受拘束的空氣", scores: { Blue: 2, Green: 1 } }
    ]
  },
  {
    id: 4,
    text: "當你感到受傷時，你習慣躲進哪種顏色的「防空洞」？",
    options: [
      { text: "充滿綠意的無人森林", scores: { Green: 2 } },
      { text: "深不見底的深夜海洋", scores: { Blue: 2, Black: 1 } },
      { text: "被陽光曝曬的沙漠", scores: { Yellow: 1, Red: 1 } },
      { text: "充滿迷霧的紫色夢境", scores: { Purple: 2 } }
    ]
  },
  {
    id: 5,
    text: "眼前有四瓶魔法藥水，喝下它能交換一項能力，你會選？",
    options: [
      { text: "【金色藥水】點石成金的好運", scores: { Yellow: 2, Green: 1 } },
      { text: "【紅色藥水】源源不絕的勇氣", scores: { Red: 2 } },
      { text: "【透明藥水】被討厭的勇氣（做自己）", scores: { Black: 1, Blue: 1 } },
      { text: "【彩虹藥水】讓人一眼愛上的魅力", scores: { Pink: 2, Purple: 1 } }
    ]
  },
  {
    id: 6,
    text: "你覺得現在的自己，最像哪種狀態的水晶？",
    options: [
      { text: "邊緣銳利，還沒被磨圓的原石", scores: { Black: 1, Green: 1 } },
      { text: "光芒太強，容易灼傷別人的透鏡", scores: { Red: 1, Yellow: 1 } },
      { text: "蒙上灰塵，暫時失去光澤的珠寶", scores: { Purple: 1, Blue: 1 } },
      { text: "碎裂後重新拼湊，有裂痕但更美的藝術品", scores: { Pink: 1, Green: 1 } }
    ]
  },
  {
    id: 7,
    text: "如果可以刪除一種情緒，你希望讓靈魂永遠免疫於？",
    options: [
      { text: "「嫉妒」－不想再比較了", scores: { Yellow: 2 } },
      { text: "「恐懼」－不想再退縮了", scores: { Red: 2, Black: 1 } },
      { text: "「孤獨」－不想再一個人了", scores: { Pink: 2, Blue: 1 } },
      { text: "「迷惘」－不想再繞路了", scores: { Purple: 1, Green: 1 } }
    ]
  },
  {
    id: 8,
    text: "測驗最後，一道光束穿透了你，在地板上折射出的影子是？",
    options: [
      { text: "堅定巨大的守護盾牌", scores: { Black: 2 } },
      { text: "隨風起舞的輕盈羽毛", scores: { Blue: 2, Green: 1 } },
      { text: "指引方向的北極星", scores: { Purple: 2 } },
      { text: "溫暖燃燒的壁爐火光", scores: { Red: 1, Yellow: 1 } }
    ]
  }
];

// --- Components ---

// Starry Background Component with Meteors
const StarryBackground = () => {
  const stars = useMemo(() => {
    return Array.from({ length: 60 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: `${Math.random() * 2 + 1}px`,
      delay: `${Math.random() * 4}s`,
      duration: `${Math.random() * 3 + 2}s`,
      opacity: Math.random() * 0.7 + 0.3
    }));
  }, []);

  const meteors = useMemo(() => {
    return Array.from({ length: 3 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 40 + 60}%`, 
      top: `${Math.random() * 40 - 20}%`,
      delay: `${i * 3 + Math.random()}s`, 
      duration: '4s'
    }));
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute bg-white rounded-full animate-twinkle"
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            animationDelay: star.delay,
            animationDuration: star.duration,
            opacity: star.opacity
          }}
        />
      ))}

      {meteors.map((meteor) => (
        <div 
          key={`meteor-${meteor.id}`}
          className="absolute w-[150px] h-[2px] bg-gradient-to-r from-transparent to-white shadow-[0_0_15px_2px_rgba(255,255,255,0.4)] animate-shooting opacity-0"
          style={{
            left: meteor.left,
            top: meteor.top,
            animationDelay: meteor.delay,
            animationDuration: meteor.duration,
            transform: 'rotate(135deg)' 
          }}
        />
      ))}
    </div>
  );
};

// 首頁水晶: Landing Crystal Component
const LandingCrystal = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const initScene = () => {
      if (!mountRef.current || !(window as any).THREE) return;
      
      // 🔮 修正：清空畫布，避免重複疊加
      while(mountRef.current.firstChild){
        mountRef.current.removeChild(mountRef.current.firstChild);
      }

      const THREE = (window as any).THREE;
  
      const scene = new THREE.Scene();
      const width = mountRef.current.clientWidth;
      const height = mountRef.current.clientHeight;
      const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
      camera.position.z = 5;
  
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(window.devicePixelRatio);
      mountRef.current.appendChild(renderer.domElement);
  
      const crystalGroup = new THREE.Group();
      scene.add(crystalGroup);
  
      const geometryOuter = new THREE.IcosahedronGeometry(2, 0);
      const materialOuter = new THREE.MeshBasicMaterial({ 
        color: 0x00ffff, 
        wireframe: true, 
        transparent: true,
        opacity: 0.8
      });
      const outerCrystal = new THREE.Mesh(geometryOuter, materialOuter);
      crystalGroup.add(outerCrystal);
  
      const geometryInner = new THREE.OctahedronGeometry(1.2, 0);
      const materialInner = new THREE.MeshBasicMaterial({ 
        color: 0xffffff,
        wireframe: true, 
        transparent: true,
        opacity: 0.6
      });
      const innerCrystal = new THREE.Mesh(geometryInner, materialInner);
      crystalGroup.add(innerCrystal);
  
      const particlesGeometry = new THREE.BufferGeometry();
      const particlesCount = 200;
      const posArray = new Float32Array(particlesCount * 3);
      for(let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 15;
      }
      particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
      const particlesMaterial = new THREE.PointsMaterial({
        size: 0.05,
        color: 0xffffff,
        transparent: true,
        opacity: 0.8
      });
      const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
      scene.add(particlesMesh);
  
      let mouseX = 0;
      let mouseY = 0;
      let targetX = 0;
      let targetY = 0;
  
      const handleMouseMove = (event: MouseEvent) => {
        const windowHalfX = window.innerWidth / 2;
        const windowHalfY = window.innerHeight / 2;
        mouseX = (event.clientX - windowHalfX);
        mouseY = (event.clientY - windowHalfY);
      };
  
      document.addEventListener('mousemove', handleMouseMove);
  
      const animate = () => {
        requestAnimationFrame(animate);
        outerCrystal.rotation.x += 0.002;
        outerCrystal.rotation.y += 0.003;
        innerCrystal.rotation.x -= 0.002;
        innerCrystal.rotation.y -= 0.002;
        particlesMesh.rotation.y += 0.0005;
  
        targetX = mouseX * 0.001;
        targetY = mouseY * 0.001;
        crystalGroup.rotation.y += 0.05 * (targetX - crystalGroup.rotation.y);
        crystalGroup.rotation.x += 0.05 * (targetY - crystalGroup.rotation.x);
  
        renderer.render(scene, camera);
      };
  
      animate();
  
      const handleResize = () => {
        if (!mountRef.current) return;
        const w = mountRef.current.clientWidth;
        const h = mountRef.current.clientHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', handleResize);
  
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('resize', handleResize);
        if (mountRef.current && mountRef.current.contains(renderer.domElement)) {
          mountRef.current.removeChild(renderer.domElement);
        }
      };
    };

    if (!(window as any).THREE) {
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
      script.async = true;
      script.onload = initScene;
      document.body.appendChild(script);
    } else {
      initScene();
    }
  }, []);
  
  return <div ref={mountRef} className="w-full h-full" />;
};


// --- [新版] 結果頁水晶 Result Crystal Component (Custom Natural Geometry) ---
const ResultCrystal = ({ color = 0xffd700 }: { color?: number }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let renderer: any;
    
    const initScene = () => {
      if (!mountRef.current || !(window as any).THREE) return;
      
      // 🔮 修正：清空畫布，避免重複疊加
      while(mountRef.current.firstChild){
        mountRef.current.removeChild(mountRef.current.firstChild);
      }
      
      const THREE = (window as any).THREE;

      // 1. Scene
      const scene = new THREE.Scene();

      // 2. Camera
      const width = mountRef.current.clientWidth;
      const height = mountRef.current.clientHeight;
      const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
      camera.position.z = 6;

      // 3. Renderer
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(window.devicePixelRatio);
      mountRef.current.appendChild(renderer.domElement);

      // 4. Custom Geometry Logic
      function createNaturalCrystalGeo(width: number, height: number) {
        const geometry = new THREE.BufferGeometry();
        const vertices = [];
        const indices = [];
        const segments = 6;
        const angleNoise: number[] = []; 
        const radiusNoise: number[] = []; 
        
        for(let i=0; i<segments; i++) {
            angleNoise.push((Math.random() - 0.5) * 0.5); 
            radiusNoise.push((Math.random() - 0.5) * 0.3);
        }

        const topWaistY = height * 0.6;
        const bottomWaistY = -height * 0.6;
        
        // 0. Top Tip
        vertices.push(
            (Math.random() - 0.5) * 0.5, 
            height + (Math.random() * 0.5), 
            (Math.random() - 0.5) * 0.5
        );

        // 1. Top Waist
        for(let i=0; i<segments; i++) {
            const baseAngle = (i / segments) * Math.PI * 2;
            const angle = baseAngle + angleNoise[i];
            const r = width + radiusNoise[i];
            const ySkew = (Math.random() - 0.5) * 0.2; 
            vertices.push(Math.cos(angle) * r, topWaistY + ySkew, Math.sin(angle) * r);
        }

        // 2. Bottom Waist
        for(let i=0; i<segments; i++) {
            const baseAngle = (i / segments) * Math.PI * 2;
            const angle = baseAngle + angleNoise[i] + 0.1; 
            const r = width + radiusNoise[i] * 0.8; 
            const ySkew = (Math.random() - 0.5) * 0.2;
            vertices.push(Math.cos(angle) * r, bottomWaistY + ySkew, Math.sin(angle) * r);
        }

        // 3. Bottom Tip
        vertices.push(
            (Math.random() - 0.5) * 0.5, 
            -height - (Math.random() * 0.5), 
            (Math.random() - 0.5) * 0.5
        );

        // Faces
        for(let i=0; i<segments; i++) {
            const next = (i + 1) % segments;
            // Top Cap
            indices.push(0, i+1, next+1);
            // Middle Body 1
            indices.push(i+1, i+7, next+7);
            // Middle Body 2
            indices.push(i+1, next+7, next+1);
            // Bottom Cap
            indices.push(13, next+7, i+7);
        }

        geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
        geometry.setIndex(indices);
        geometry.computeVertexNormals(); 

        return geometry;
      }

      // Group
      const mainGroup = new THREE.Group();
      scene.add(mainGroup);

      // Create Crystal Mesh
      const rawCrystalGeo = createNaturalCrystalGeo(1.0, 1.8);
      
      const rawCrystalMat = new THREE.MeshBasicMaterial({ 
        color: color, 
        wireframe: true,
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide
      });

      const rawCrystal = new THREE.Mesh(rawCrystalGeo, rawCrystalMat);
      mainGroup.add(rawCrystal);

      // Particles
      const particlesGeometry = new THREE.BufferGeometry();
      const particlesCount = 300;
      const posArray = new Float32Array(particlesCount * 3);
      for(let i = 0; i < particlesCount * 3; i++) {
          posArray[i] = (Math.random() - 0.5) * 20; 
      }
      particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
      const particlesMaterial = new THREE.PointsMaterial({
          size: 0.05,
          color: 0xffffff,
          transparent: true,
          opacity: 0.6
      });
      const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
      scene.add(particlesMesh);

      // Animation
      let mouseX = 0;
      let mouseY = 0;
      let targetX = 0;
      let targetY = 0;
      let time = 0;

      const handleMouseMove = (event: MouseEvent) => {
          const windowHalfX = window.innerWidth / 2;
          const windowHalfY = window.innerHeight / 2;
          mouseX = (event.clientX - windowHalfX);
          mouseY = (event.clientY - windowHalfY);
      };
      document.addEventListener('mousemove', handleMouseMove);

      const animate = () => {
          requestAnimationFrame(animate);
          time += 0.01;

          // Rotation & Movement logic
          rawCrystal.rotation.y += 0.005 + Math.sin(time * 0.5) * 0.001; 
          rawCrystal.rotation.x = Math.sin(time * 0.3) * 0.1; 
          rawCrystal.rotation.z = Math.cos(time * 0.2) * 0.05;
          mainGroup.position.y = Math.sin(time * 0.7) * 0.15;

          particlesMesh.rotation.y += 0.0005;

          targetX = mouseX * 0.0005;
          targetY = mouseY * 0.0005;

          mainGroup.rotation.y += 0.05 * (targetX - mainGroup.rotation.y);
          mainGroup.rotation.x += 0.05 * (targetY - mainGroup.rotation.x);

          renderer.render(scene, camera);
      };

      animate();

      const handleResize = () => {
          if (!mountRef.current) return;
          const w = mountRef.current.clientWidth;
          const h = mountRef.current.clientHeight;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
      };
      window.addEventListener('resize', handleResize);

      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('resize', handleResize);
        if (mountRef.current && mountRef.current.contains(renderer.domElement)) {
            mountRef.current.removeChild(renderer.domElement);
        }
      };
    };

    if (!(window as any).THREE) {
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
      script.async = true;
      script.onload = initScene;
      document.body.appendChild(script);
    } else {
      initScene();
    }

  }, [color]);

  return <div ref={mountRef} className="w-full h-full" />;
};

const CrystalOrb = ({ result, size = 'lg', pulse = true, className = '' }: { result: ResultType, size?: 'sm' | 'md' | 'lg', pulse?: boolean, className?: string }) => {
  const data = RESULTS[result];
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-16 h-16',
    lg: 'w-64 h-64' 
  };

  if (size === 'lg') {
     const crystalColor = CRYSTAL_COLORS[result] || 0xffd700;
     return (
        <div className={`relative ${sizeClasses[size]} flex items-center justify-center ${className}`}>
             {/* 3D Canvas */}
             <div className="absolute inset-0 z-10">
                 <ResultCrystal color={crystalColor} />
             </div>
             
             {/* Background Glow */}
             <div className={`absolute inset-4 rounded-full bg-gradient-to-br ${data.gradient} blur-2xl opacity-40 animate-pulse-slow`}></div>
        </div>
     );
  }

  // Small icons
  return (
    <div className={`relative rounded-full bg-gradient-to-br ${data.gradient} ${sizeClasses[size]} ${data.shadow} shadow-lg flex items-center justify-center ${className}`}>
      <div className="absolute top-0 left-1 w-1/3 h-1/3 bg-white/40 blur-sm rounded-full"></div>
      <div className="absolute inset-0 rounded-full bg-gradient-to-t from-transparent via-white/10 to-white/30 opacity-80"></div>
    </div>
  );
};

// Main Component - 結構大重構
// 將背景和音樂元件移到最外層，確保切換頁面時不會被銷毀
export default function App() {
  const [step, setStep] = useState<'landing' | 'quiz' | 'calculating' | 'result'>('landing');
  const [currentQ, setCurrentQ] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [scores, setScores] = useState<Record<ResultType, number>>({
    Yellow: 0, Pink: 0, Red: 0, Purple: 0, Green: 0, Blue: 0, Black: 0
  });
  const [finalResult, setFinalResult] = useState<ResultType>('Yellow');
  const [showViralCard, setShowViralCard] = useState(false);
  const quizContainerRef = useRef<HTMLDivElement>(null);

  // AI 相關 State
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);

  // 1. 強制載入字體的 useEffect
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400..700&family=Noto+Serif+TC:wght@300;400;700&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  // 音樂控制邏輯
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false); // 預設不播放，等待使用者點擊

  // 🎵 只在用戶點擊「開始」時嘗試播放音樂
  const startQuiz = () => {
    // 嘗試播放音樂
    if (audioRef.current && !isMusicPlaying) {
      audioRef.current.play()
        .then(() => setIsMusicPlaying(true))
        .catch(err => console.log("Auto-play prevented by browser:", err));
    }

    setStep('quiz');
    setCurrentQ(0);
    setScores({ Yellow: 0, Pink: 0, Red: 0, Purple: 0, Green: 0, Blue: 0, Black: 0 });
    setAiAnalysis(null); // Reset AI result
  };

  // 手動開關音樂
  const toggleMusic = () => {
    if (!audioRef.current) return;
    
    if (isMusicPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.log("Play failed:", e));
    }
    setIsMusicPlaying(!isMusicPlaying);
  };

  const handleAnswer = (optionScores: Partial<Record<ResultType, number>>) => {
    const newScores = { ...scores };
    (Object.keys(optionScores) as ResultType[]).forEach((key) => {
      newScores[key] = (newScores[key] || 0) + (optionScores[key] || 0);
    });
    setScores(newScores);

    setIsTransitioning(true);

    setTimeout(() => {
        if (currentQ < QUESTIONS.length - 1) {
            setCurrentQ(currentQ + 1);
            setIsTransitioning(false);
            if (quizContainerRef.current) {
                quizContainerRef.current.scrollTo(0, 0);
            }
        } else {
            calculateResult(newScores);
        }
    }, 400); 
  };

  const calculateResult = (finalScores: Record<ResultType, number>) => {
    setStep('calculating');
    setTimeout(() => {
      let winner: ResultType = 'Yellow';
      let maxScore = -1;
      
      (Object.keys(finalScores) as ResultType[]).forEach((key) => {
        if (finalScores[key] > maxScore) {
          maxScore = finalScores[key];
          winner = key;
        }
      });
      
      setFinalResult(winner);
      setStep('result');
      setIsTransitioning(false);
    }, 2000);
  };

  const generateAIReading = async () => {
    if (isGeneratingAI || aiAnalysis) return;
    setIsGeneratingAI(true);

    const resultData = RESULTS[finalResult];
    const prompt = `你是一位神祕的礦石能量療癒師。使用者的靈魂水晶結果是「${resultData.name}」（${resultData.title}）。
        特質關鍵字：${resultData.keywords.join(', ')}。
        靈魂掃描：${resultData.soulScan}。
        請根據以上資訊，為這位使用者連結宇宙，下載一段「今日的靈魂光訊」。
        內容包含：
        1. 🔮 當下能量狀態（一句話）
        2. ✨ 宇宙給予的指引與建議（約 50 字，富有詩意與畫面感）
        3. 🌙 推薦的一個微小儀式（例如：喝一杯溫水、看著天空發呆等）
        請使用繁體中文，語氣溫柔、療癒且帶有神祕感。不要使用 Markdown 格式，直接分段即可。`;

    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }],
            }),
        });

        const data = await response.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
            setAiAnalysis(text);
        } else {
            setAiAnalysis("宇宙訊號干擾中，請稍後再試...");
        }
    } catch (error) {
        console.error("AI Generation Error:", error);
        setAiAnalysis("無法連結宇宙訊號，請檢查網路連線。");
    } finally {
        setIsGeneratingAI(false);
    }
  };

  const resultData = RESULTS[finalResult];

  // 渲染當前步驟的內容
  const renderStepContent = () => {
    if (step === 'landing') {
      return (
        <div className="z-10 flex flex-col items-center max-w-md w-full text-center space-y-12 animate-fade-in-up">
          <div className="relative group cursor-pointer" onClick={startQuiz}>
            <div className="absolute -inset-4 bg-white/20 rounded-full blur-xl group-hover:bg-white/30 transition-all duration-1000"></div>
            <div className="w-48 h-48 rounded-full overflow-hidden border-2 border-white/20 shadow-[0_0_50px_rgba(255,255,255,0.3)] bg-black/40 backdrop-blur-sm animate-float">
               <LandingCrystal />
            </div>
          </div>

          <div className="space-y-4">
            <h1 className="text-3xl font-bold tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-white to-blue-200 drop-shadow-lg">
              靈魂色譜
            </h1>
            <h2 className="text-sm tracking-widest text-white/60 uppercase" style={{ fontFamily: '"Century Gothic", sans-serif' }}>
                -xiabenhow-
            </h2>
            
            <div className="pt-4 flex flex-col items-center">
                <p className="text-lg text-blue-100/90 tracking-wide font-light leading-relaxed mb-2">
                  在光的縫隙中，<br/>找回那個遺失的自己。
                </p>
                <p className="text-base text-blue-200/60 -mt-1 font-light" style={{ fontFamily: "'Dancing Script', cursive" }}>
                  A journey to rediscover your soul<br/>through light and shadow.
                </p>
            </div>
          </div>

          <button 
            onClick={startQuiz}
            className="group relative px-10 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 rounded-full text-white font-medium tracking-widest transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.1)] overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              開始光影追蹤 <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          </button>
        </div>
      );
    }

    if (step === 'quiz') {
      const q = QUESTIONS[currentQ];
      return (
        <div className="max-w-md w-full z-10 flex flex-col h-full justify-center" ref={quizContainerRef}>
          <div className="absolute top-10 left-10 w-64 h-64 bg-pink-500/10 blur-[80px] rounded-full animate-pulse-slow"></div>
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-cyan-500/10 blur-[80px] rounded-full animate-pulse-slow delay-700"></div>
          
          <div className="w-full mb-8 space-y-2">
            <div className="flex items-center justify-between text-xs text-white/40 px-1 tracking-widest">
                <span>QUEST {currentQ + 1 < 10 ? `0${currentQ + 1}` : currentQ + 1}</span>
                <span>0{QUESTIONS.length}</span>
            </div>
            <div className="h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
                <div 
                className="h-full bg-gradient-to-r from-purple-400 to-pink-400 transition-all duration-700 ease-out"
                style={{ width: `${((currentQ + 1) / QUESTIONS.length) * 100}%` }}
                ></div>
            </div>
          </div>

          <div className={`transition-all duration-500 ease-in-out transform ${isTransitioning ? 'opacity-0 translate-y-4 scale-95 blur-sm' : 'opacity-100 translate-y-0 scale-100 blur-0'}`}>
            <div className="min-h-[140px] flex items-center justify-center mb-8">
                <h2 className="text-2xl font-light leading-relaxed text-center tracking-wide text-white/90 drop-shadow-md">
                {q.text}
                </h2>
            </div>

            <div className="space-y-4">
                {q.options.map((opt, idx) => (
                <button
                    key={idx}
                    onClick={() => handleAnswer(opt.scores)}
                    className="w-full p-5 text-left bg-white/5 hover:bg-white/10 active:bg-white/20 backdrop-blur-md border border-white/10 hover:border-white/30 rounded-xl transition-all duration-300 transform hover:-translate-y-1 group relative overflow-hidden"
                >
                    <span className="relative z-10 text-white/70 group-hover:text-white transition-colors tracking-wide text-sm">{opt.text}</span>
                    <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
                ))}
            </div>
          </div>
        </div>
      );
    }

    if (step === 'calculating') {
      return (
        <div className="flex flex-col items-center justify-center z-50">
          <div className="relative">
            <div className="w-20 h-20 border-2 border-white/5 border-t-white/80 rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-white/80 animate-pulse" />
            </div>
          </div>
          <div className="mt-8 space-y-2 text-center">
              <p className="text-white/60 tracking-[0.3em] text-sm animate-pulse">正在解析靈魂光譜...</p>
              <p className="text-white/30 text-xs">AI 光影共振計算中</p>
          </div>
        </div>
      );
    }

    if (step === 'result') {
      return (
        <div className={`max-w-md mx-auto min-h-screen p-6 pb-24 flex flex-col relative z-10 transition-all duration-500 ${showViralCard ? 'blur-md opacity-30 pointer-events-none' : 'opacity-100'}`}>
          <div className={`fixed inset-0 bg-gradient-to-br ${resultData.bgGradient} -z-20 transition-all duration-1000`}></div>
          <div className={`fixed top-[-20%] right-[-20%] w-[80%] h-[80%] opacity-30 blur-[120px] rounded-full bg-gradient-to-br ${resultData.gradient} -z-10 animate-pulse-slow`}></div>

          {/* Header Actions */}
          <div className="flex justify-between items-center mb-6 pt-2 px-4">
            <button onClick={() => window.location.reload()} className="p-2 bg-white/5 rounded-full hover:bg-white/10 border border-white/5 transition-colors">
              <RefreshCcw className="w-5 h-5 text-white/60" />
            </button>
            {/* 移除光影共振實驗報告文字 */}
            {/* 找隊友按鈕：強化視覺設計 */}
            <button 
              onClick={() => setShowViralCard(true)} 
              className="relative group flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 rounded-full text-white font-medium tracking-wider shadow-[0_0_20px_rgba(168,85,247,0.5)] hover:shadow-[0_0_30px_rgba(168,85,247,0.8)] hover:scale-105 active:scale-95 transition-all duration-300 overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out"></div>
              <Share2 className="w-4 h-4 relative z-10" />
              <span className="text-sm relative z-10" style={{ fontFamily: '"Noto Serif TC", serif' }}>找隊友</span>
            </button>
          </div>

          {/* Crystal Hero Section */}
          <div className="flex flex-col items-center mb-8 animate-fade-in-up">
            <div className="mb-6 relative animate-float flex flex-col items-center">
              <CrystalOrb result={finalResult} size="lg" />
              {!CRYSTAL_IMAGES[finalResult] && <div className="absolute -inset-4 border border-white/10 rounded-full scale-110 animate-spin-slow opacity-50 pointer-events-none"></div>}
            </div>
            
            <div className={`text-xs font-bold tracking-[0.3em] mb-3 ${resultData.colorCode} uppercase opacity-80`}>{resultData.id} CRYSTAL</div>
            <h1 className="text-4xl font-bold mb-3 text-center tracking-wider shadow-black drop-shadow-xl">{resultData.name}</h1>
            <div className="px-5 py-1.5 bg-white/5 backdrop-blur-md rounded-full border border-white/10 text-sm tracking-widest text-white/90 shadow-lg">
              {resultData.title}
            </div>
          </div>

          {/* Keywords */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {resultData.keywords.map((k, i) => (
              <span key={i} className="text-xs text-white/80 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10 shadow-sm backdrop-blur-sm">
                {k}
              </span>
            ))}
          </div>

          {/* Soul Analysis Card */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 mb-6 space-y-4 shadow-xl relative overflow-hidden group">
            <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${resultData.gradient} opacity-50`}></div>
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className={`w-5 h-5 ${resultData.colorCode}`} />
              <h3 className="font-bold text-lg tracking-wide">靈魂掃描</h3>
            </div>
            <p className="text-white/80 text-sm leading-7 text-justify font-light">
              {resultData.soulScan}
            </p>
          </div>

          {/* ✨ AI Cosmic Message Section */}
          <div className="mb-8">
             {!aiAnalysis ? (
                <button 
                    onClick={generateAIReading}
                    disabled={isGeneratingAI}
                    className={`w-full py-4 rounded-xl font-bold text-center transition-all duration-300 relative overflow-hidden group/ai bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-white/20 hover:border-white/40 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)]`}
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover/ai:translate-x-[100%] transition-transform duration-1000"></div>
                    <span className="relative z-10 flex items-center justify-center gap-2 text-white/90 tracking-widest text-sm">
                        {isGeneratingAI ? <><Loader2 className="w-4 h-4 animate-spin"/> 連結宇宙訊號中...</> : <><Sparkles className="w-4 h-4 text-purple-300"/> 讀取今日宇宙光訊</>}
                    </span>
                </button>
             ) : (
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 animate-fade-in relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-400 to-transparent opacity-50"></div>
                    <h4 className="text-center text-purple-200 text-sm font-bold tracking-[0.2em] mb-4 flex items-center justify-center gap-2">
                        <Sparkles className="w-3 h-3"/> 宇宙光訊
                    </h4>
                    <div className="text-white/80 text-sm leading-7 text-justify font-light whitespace-pre-line" style={{ fontFamily: '"Noto Serif TC", "Songti TC", serif' }}>
                        {aiAnalysis}
                    </div>
                </div>
             )}
          </div>

          {/* Social Magnetic Field */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex flex-col items-center text-center relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-20 h-20 bg-pink-500/20 blur-xl rounded-full"></div>
              {/* 這裡套用文青字體 Noto Serif TC */}
              <span className="text-xs text-pink-200 mb-3 flex items-center gap-1 tracking-wider font-medium" style={{ fontFamily: '"Noto Serif TC", "Songti TC", "PMingLiU", "Times New Roman", serif' }}>
                  <Heart className="w-3 h-3 fill-pink-400 text-pink-400"/> 尋找隊友
              </span>
              <div className="flex -space-x-2 mb-2">
                  {resultData.soulmates.map((mate, idx) => (
                      <CrystalOrb key={idx} result={mate} size="sm" pulse={false} className="border-2 border-slate-900" />
                  ))}
              </div>
              {/* 這裡套用文青字體 Noto Serif TC */}
              <div className="text-xs font-bold text-white/90" style={{ fontFamily: '"Noto Serif TC", "Songti TC", "PMingLiU", "Times New Roman", serif' }}>
                  {resultData.soulmates.map(m => RESULTS[m].name).join(' & ')}
              </div>
              <span className="text-[10px] text-white/40 mt-1">快去找他</span>
            </div>

            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex flex-col items-center text-center relative overflow-hidden">
              <div className="absolute -top-10 -left-10 w-20 h-20 bg-gray-500/20 blur-xl rounded-full"></div>
              {/* 這裡套用文青字體 Noto Serif TC */}
              <span className="text-xs text-gray-300 mb-3 flex items-center gap-1 tracking-wider font-medium" style={{ fontFamily: '"Noto Serif TC", "Songti TC", "PMingLiU", "Times New Roman", serif' }}>
                  <ShieldAlert className="w-3 h-3 text-gray-400"/> 避雷警示
              </span>
              <div className="mb-2">
                  <CrystalOrb result={resultData.nemesis} size="sm" pulse={false} />
              </div>
              {/* 這裡套用文青字體 Noto Serif TC */}
              <div className="text-xs font-bold text-white/90" style={{ fontFamily: '"Noto Serif TC", "Songti TC", "PMingLiU", "Times New Roman", serif' }}>{RESULTS[resultData.nemesis].name}</div>
              <span className="text-[10px] text-white/40 mt-1">相愛相殺</span>
            </div>
          </div>

          {/* Energy Prescription */}
          <div className="relative group rounded-3xl p-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent mb-8">
            <div className="bg-slate-900/90 backdrop-blur-2xl rounded-3xl p-6 relative overflow-hidden">
              <h3 className="font-bold text-lg mb-3 flex items-center gap-2 text-white">
                🔮 能量處方箋
              </h3>
              <div className="h-[1px] w-full bg-white/10 mb-4"></div>
              <p className="text-white/70 text-sm leading-relaxed mb-6 text-justify font-light">
                {resultData.prescription}
              </p>
              
              <a 
                href={PRODUCT_LINK} 
                target="_blank" 
                rel="noopener noreferrer"
                className={`block w-full py-4 rounded-xl font-bold text-center transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] bg-gradient-to-r ${resultData.gradient} text-white shadow-lg shadow-white/10 relative overflow-hidden group/btn`}
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></div>
                <span className="relative z-10 flex items-center justify-center gap-2 tracking-widest text-sm">
                  {resultData.ctaText} <ArrowRight className="w-4 h-4" />
                </span>
              </a>
              <p className="text-[10px] text-center text-white/30 mt-3">
                *此處方需透過 DIY 手作啟動磁場
              </p>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
      <style>
          {`
          @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400..700&family=Noto+Serif+TC:wght@300;400;700&display=swap');
          @keyframes float {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(-10px); }
          }
          @keyframes pulse-slow {
              0%, 100% { opacity: 1; }
              50% { opacity: 0.6; }
          }
          @keyframes spin-slow {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
          }
          @keyframes fade-in-up {
              from { opacity: 0; transform: translateY(20px); }
              to { opacity: 1; transform: translateY(0); }
          }
          @keyframes twinkle {
              0%, 100% { opacity: 0.2; transform: scale(0.8); }
              50% { opacity: 1; transform: scale(1.2); }
          }
          @keyframes shooting {
              0% { 
                  transform: translateX(0) translateY(0) rotate(135deg); 
                  opacity: 1; 
              }
              100% { 
                  transform: translateX(-600px) translateY(600px) rotate(135deg); 
                  opacity: 0; 
              }
          }
          .animate-float {
              animation: float 4s ease-in-out infinite;
          }
          .animate-pulse-slow {
              animation: pulse-slow 4s ease-in-out infinite;
          }
          .animate-spin-slow {
              animation: spin-slow 12s linear infinite;
          }
          .animate-fade-in-up {
              animation: fade-in-up 0.8s ease-out forwards;
          }
          .animate-twinkle {
              animation-name: twinkle;
              animation-iteration-count: infinite;
              animation-timing-function: ease-in-out;
          }
          .animate-shooting {
              animation-name: shooting;
              animation-timing-function: ease-out;
              animation-iteration-count: infinite;
          }
          `}
      </style>

      {/* 🎵 音樂播放元件 (左上角喇叭按鈕) */}
      <div className="fixed top-4 left-4 z-50">
        <audio 
            ref={audioRef} 
            loop 
            src={BACKGROUND_MUSIC_URL} 
            preload="auto"
            onError={(e) => console.log("Audio load error:", e)}
        />
        <button 
            onClick={toggleMusic}
            className="group relative flex items-center justify-center w-10 h-10 bg-black/40 backdrop-blur-md rounded-full border border-white/10 text-white hover:bg-white/10 transition-all duration-300"
        >
            {isMusicPlaying ? (
            <>
                <Volume2 className="w-5 h-5 text-white/90" />
                <span className="absolute -inset-1 rounded-full border border-white/20 animate-ping opacity-20"></span>
            </>
            ) : (
            <VolumeX className="w-5 h-5 text-white/50" />
            )}
        </button>
      </div>

      <StarryBackground />

      <div className="absolute top-[-20%] left-[-20%] w-[150%] h-[150%] bg-purple-600/20 blur-[120px] rounded-full animate-pulse-slow"></div>
      <div className="absolute bottom-[-20%] right-[-20%] w-[100%] h-[100%] bg-blue-600/20 blur-[100px] rounded-full"></div>

      {renderStepContent()}

      {/* --- Viral Share Card Overlay --- */}
      {showViralCard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in backdrop-blur-lg bg-black/60">
          <div className="absolute inset-0" onClick={() => setShowViralCard(false)}></div>
          
          <div className="relative bg-slate-950 w-full max-w-[340px] aspect-[9/16] rounded-[32px] overflow-hidden shadow-2xl border-4 border-slate-900 flex flex-col" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setShowViralCard(false)} className="absolute top-4 right-4 z-20 p-2 bg-black/40 backdrop-blur-md rounded-full text-white/80 hover:bg-black/60 border border-white/10">
              <X className="w-5 h-5" />
            </button>

            <div className={`absolute inset-0 bg-gradient-to-br ${resultData.bgGradient} opacity-100`}></div>
            <div className={`absolute top-[-10%] right-[-40%] w-[120%] h-[60%] rounded-full bg-gradient-to-br ${resultData.gradient} opacity-30 blur-[80px]`}></div>

            <div className="relative z-10 h-full flex flex-col items-center p-6 pt-12 pb-8 justify-between">
                <div className="text-center w-full">
                    <div className="text-[10px] uppercase tracking-[0.3em] text-white/50 mb-3 border-b border-white/10 pb-3 mx-8">Soul Crystal Color</div>
                    <div className="text-4xl font-black text-white leading-none mb-1">我是</div>
                    <h2 className={`text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r ${resultData.gradient} drop-shadow-sm`}>
                        {resultData.name}
                    </h2>
                    <div className="mt-3 inline-block px-4 py-1 bg-white/10 rounded-full text-xs text-white/90 backdrop-blur-md border border-white/20 tracking-wider font-bold shadow-lg">
                    {resultData.keywords[0]}
                    </div>
                </div>

                <div className="relative transform scale-125 my-4">
                    <CrystalOrb result={finalResult} size="lg" />
                    <div className="absolute -right-4 -bottom-4 bg-white/10 backdrop-blur-md border border-white/20 p-2 rounded-xl rotate-12 shadow-lg">
                        <span className="text-2xl">✨</span>
                    </div>
                </div>

                <div className="w-full bg-black/20 backdrop-blur-xl rounded-2xl p-4 border border-white/10 shadow-inner">
                    <div className="flex justify-between items-start gap-4">
                        <div className="flex-1 flex flex-col items-center">
                            <span className="text-[10px] text-pink-300 mb-2 tracking-wider flex items-center gap-1 font-medium" style={{ fontFamily: '"Noto Serif TC", "Songti TC", "PMingLiU", "Times New Roman", serif' }}>
                                <Heart className="w-3 h-3"/> 尋找隊友
                            </span>
                            <div className="w-14 h-14 rounded-full border-2 border-dashed border-white/30 bg-white/5 flex items-center justify-center mb-2 relative">
                                <span className="text-2xl opacity-50">+</span>
                                <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-slate-800 border border-white/20 flex items-center justify-center">
                                    <div className={`w-2 h-2 rounded-full bg-gradient-to-br ${RESULTS[resultData.soulmates[0]].gradient}`}></div>
                                </div>
                            </div>
                            <span className="text-[10px] text-white/40" style={{ fontFamily: '"Noto Serif TC", "Songti TC", "PMingLiU", "Times New Roman", serif' }}>@{RESULTS[resultData.soulmates[0]].name}</span>
                        </div>
                        <div className="w-[1px] h-16 bg-white/10 self-center"></div>
                        <div className="flex-1 flex flex-col items-center">
                            <span className="text-[10px] text-gray-300 mb-2 tracking-wider flex items-center gap-1 font-medium" style={{ fontFamily: '"Noto Serif TC", "Songti TC", "PMingLiU", "Times New Roman", serif' }}>
                                <ShieldAlert className="w-3 h-3 text-gray-400"/> 避雷警示
                            </span>
                             <div className="w-14 h-14 rounded-full border-2 border-dashed border-white/30 bg-white/5 flex items-center justify-center mb-2 relative">
                                <span className="text-2xl opacity-50">+</span>
                                <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-slate-800 border border-white/20 flex items-center justify-center">
                                    <div className={`w-2 h-2 rounded-full bg-gradient-to-br ${RESULTS[resultData.nemesis].gradient}`}></div>
                                </div>
                            </div>
                             <span className="text-[10px] text-white/40" style={{ fontFamily: '"Noto Serif TC", "Songti TC", "PMingLiU", "Times New Roman", serif' }}>@{RESULTS[resultData.nemesis].name}</span>
                        </div>
                    </div>
                </div>

                <div className="text-center w-full mt-2">
                    <p className="font-bold text-white text-lg mb-1 tracking-wider drop-shadow-md">誰要來當我的隊友？</p>
                    <div className="flex items-center justify-center gap-2 text-white/50 text-[10px] bg-black/20 py-1.5 px-4 rounded-full mx-auto w-max">
                        <Camera className="w-3 h-3" />
                        截圖分享 . 掃描測驗
                    </div>
                </div>
            </div>
          </div>
        </div>
      )}

      {/* --- DEV / QUICK SWITCH BAR (Hidden on mobile) --- */}
      <div className="fixed bottom-4 left-4 z-50 hidden md:flex gap-2 bg-black/40 backdrop-blur-md p-2 rounded-full border border-white/10 opacity-50 hover:opacity-100 transition-opacity">
          {(Object.keys(RESULTS) as ResultType[]).map((r) => (
              <button 
                key={r}
                onClick={() => setFinalResult(r)}
                className={`w-3 h-3 rounded-full bg-gradient-to-br ${RESULTS[r].gradient} ${finalResult === r ? 'ring-2 ring-white scale-125' : ''}`}
                title={`Switch to ${r}`}
              />
          ))}
      </div>
    </div>
  );
}