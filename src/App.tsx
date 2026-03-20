/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function App() {
  return (
    <div className="min-h-screen bg-[rgb(255,221,176)] flex items-center justify-center p-4">
      <div className="box bg-[rgb(238,192,161)] w-[380px] max-w-full rounded-xl shadow-[15px_15px_30px_rgba(0,0,0,0.25)] overflow-hidden animate-shake transition-shadow duration-300">
        <div 
          className="top h-[330px] relative bg-cover bg-center flex items-end p-6"
          style={{ 
            backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.6), transparent), url('https://static.wixstatic.com/media/85c0bf_686e8bb61f2a456283758d302adddbf4~mv2.jpg/v1/fill/w_640,h_542,al_c,q_80,usm_0.66_1.00_0.01,enc_auto/85c0bf_686e8bb61f2a456283758d302adddbf4~mv2.jpg')` 
          }}
        >
          <h2 className="text-white text-3xl font-bold tracking-tight">
            浮光書店 <span className="smalltxt text-lg font-normal opacity-80 block sm:inline">IlluminationBooks</span>
          </h2>
        </div>
        
        <div className="bottom p-8">
          <ul className="space-y-6 mb-8">
            <li className="flex flex-col gap-1">
              <h3 className="text-white/60 text-xs font-bold uppercase tracking-widest">地址</h3>
              <p className="text-white font-medium">103 台北市大同區赤峰街 47 巷 16 號 2 樓</p>
            </li>
            <li className="flex flex-col gap-1">
              <h3 className="text-white/60 text-xs font-bold uppercase tracking-widest">電話</h3>
              <p className="text-white font-medium">02 2550 7288</p>
            </li>
            <li className="flex flex-col gap-1">
              <h3 className="text-white/60 text-xs font-bold uppercase tracking-widest">開放時間</h3>
              <p className="text-white font-medium">今日正常營業 · 14:00–21:30</p>
            </li>
          </ul>
          
          <div className="bottons flex gap-3">
            <a 
              className="btn1 flex-1 bg-[rgb(235,165,119)] text-white text-center py-3 rounded-lg font-medium hover:opacity-90 transition-all shadow-md" 
              href="https://www.instagram.com/illuminationbooks/"
              target="_blank"
              rel="noopener noreferrer"
            >
              前往網站
            </a>
            <a 
              className="btn2 flex-1 bg-[rgb(235,165,119)] text-white text-center py-3 rounded-lg font-medium hover:opacity-90 transition-all shadow-md" 
              href="https://duringmyjourney.com/illuminationbooks/"
              target="_blank"
              rel="noopener noreferrer"
            >
              更多訊息
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
