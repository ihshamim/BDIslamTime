let zone=sessionStorage['bd.zone']||'Asia/Dhaka'
function today(){return new Date().toLocaleDateString('sv-SE',{timeZone:zone})}
function wallClock(){
 const now=new Date()
 return new Date(now.toLocaleDateString('sv-SE',{timeZone:zone})+'T'+now.toLocaleTimeString('en-GB',{timeZone:zone,hourCycle:'h23'}))
}
        const state = {
            lang: localStorage.getItem('app_lang') || 'bn',
            theme: localStorage.getItem('app_theme') || 'light',
            lat: 23.8103, 
            lng: 90.4125,
            location: 'ঢাকা, বাংলাদেশ',
            selectedDate: today(),
            timings: null,
            hijriDate: null,
            nextPrayer: null,
            tasbih: parseInt(localStorage.getItem('tasbih_count') || 0),
            audio: new Audio(),
            surahs: [],
            namesLoaded: false
        };

        const dict = {
            bn: {
                appName: 'বিডি ইসলাম টাইম',
                slogan: 'আপনার দৈনন্দিন ইবাদতের বিশ্বস্ত আধুনিক সঙ্গী',
                introTitle: 'প্ল্যাটফর্ম পরিচিতি',
                introText: 'বিডি ইসলাম টাইম হলো একটি আধুনিক, বিজ্ঞাপনমুক্ত এবং ব্যবহারকারীবান্ধব ইসলামিক ওয়েব অ্যাপ্লিকেশন। নির্ভুল নামাজের সময়, আল-কুরআন এবং হাদিসের এক বিশাল ভাণ্ডার নিয়ে এটি তৈরি করা হয়েছে।',
                objTitle: 'আমাদের উদ্দেশ্য',
                objText: 'প্রযুক্তির উৎকর্ষতাকে কাজে লাগিয়ে প্রতিটি মুসলিমের দৈনন্দিন ইবাদত ও ইসলামিক জীবনযাপনকে আরও সহজ, গোছানো এবং সুন্দর করে তোলাই আমাদের মূল লক্ষ্য।',
                featuresTitle: 'কেন আমরা আলাদা?',
                featuresText: 'সম্পূর্ণ বিজ্ঞাপনমুক্ত, শতভাগ প্রাইভেসি এবং অত্যাধুনিক প্রযুক্তির সমন্বয়ে তৈরি এই প্ল্যাটফর্মটি আপনাকে দেবে এক প্রিমিয়াম অভিজ্ঞতা।',
                futureTitle: 'ভবিষ্যৎ পরিকল্পনা',
                futureText: 'খুব শিগগিরই আমরা অফলাইন ব্যবহারের সুবিধা, ডেডিকেটেড মোবাইল অ্যাপ এবং আরও নতুন ইসলামিক টুলস যুক্ত করতে কাজ করে যাচ্ছি।',
                home: 'হোম', allMenu: 'সকল মেনু',
                fajr: 'ফজর', sunrise: 'সূর্যোদয়', dhuhr: 'যোহর', asr: 'আসর', maghrib: 'মাগরিব', isha: 'এশা', tahajjud: 'তাহাজ্জুদ', midnight: 'মধ্যরাত',
                sehri: 'সেহরির শেষ', iftar: 'ইফতারের সময়', remaining: 'বাকি', next: 'পরবর্তী ইবাদত', location: 'অবস্থান', detecting: 'খুঁজছি...',
                left: 'বাকি', ended: 'সময় পার হয়েছে',
                prayers: 'নামাজ', quran: 'কুরআন', hadith: 'হাদিস', roza: 'রোজা', events: 'ইভেন্টস',
                searchLoc: 'শহর বা এলাকা খুঁজুন...', searchSurah: 'সূরা খুঁজুন...',
                fastingSummary: 'রোজার সারসংক্ষেপ', dailyGoal: 'আজকের লক্ষ্য', fastingDuration: 'সময়কাল:',
                homeRozaTitle: 'আজকের সেহরি ও ইফতার', rozaDetails: 'রোজার বিস্তারিত দেখতে ক্লিক করুন', sehriLabel: 'সেহরি', iftarLabel: 'ইফতার',
                installApp: 'ইন্সটল',
                dailySummaryTitle: 'আজকের ইসলামিক সারসংক্ষেপ', copyBtn: 'কপি',
                tools: 'ইসলামিক টুলস', tasbih: 'তাসবিহ', zakatCalc: 'যাকাত ক্যালকুলেটর', fitraCalc: 'ফিতরা ক্যালকুলেটর', comingSoon: 'শীঘ্রই আসছে', prayerSchedule: 'নামাজের সময়সূচী',
                todayDateAndTime: 'আজকের তারিখ ও সময়', dua: 'দোয়া', kalima: 'কালিমা', asmaulHusna: '৯৯ নাম', calendar: 'ক্যালেন্ডার',
                controls: 'কন্ট্রোল', settings: 'সেটিংস', changeDate: 'তারিখ', language: 'ভাষা', theme: 'থিম', refresh: 'রিফ্রেশ', alerts: 'এলার্ট', compare: 'তুলনা',
                dailyAlerts: 'দৈনন্দিন এলার্ট', currentLocDate: 'অবস্থান ও তারিখ', fullSchedule: 'সম্পূর্ণ সময়সূচী'
            },
            en: {
                appName: 'BD ISLAM TIME',
                slogan: 'Your Trusted Modern Companion for Daily Worship',
                introTitle: 'Platform Introduction',
                introText: 'BD Islam Time is a modern, ad-free, and user-friendly Islamic web application featuring accurate prayer times, Al-Quran, and a vast collection of Hadith.',
                objTitle: 'Our Objective',
                objText: 'Our primary goal is to make daily worship and the Islamic lifestyle easier, organized, and beautiful for every Muslim using the excellence of modern technology.',
                featuresTitle: 'Why Choose Us?',
                featuresText: 'Completely ad-free, 100% privacy-focused, and built with cutting-edge technology, this platform offers you a premium experience.',
                futureTitle: 'Future Plans',
                futureText: 'We are actively working to introduce offline support, a dedicated mobile app, and more innovative Islamic tools very soon.',
                home: 'Home', allMenu: 'All Menu',
                fajr: 'Fajr', sunrise: 'Sunrise', dhuhr: 'Dhuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Isha', tahajjud: 'Tahajjud', midnight: 'Midnight',
                sehri: 'Sehri End', iftar: 'Iftar Time', remaining: 'Remaining', next: 'Next Prayer', location: 'Location', detecting: 'Detecting...',
                left: 'left', ended: 'Ended',
                prayers: 'Prayers', quran: 'Quran', hadith: 'Hadith', roza: 'Fasting', events: 'Events',
                searchLoc: 'Search city or area...', searchSurah: 'Search Surah...',
                fastingSummary: 'Fasting Summary', dailyGoal: 'Daily Goal', fastingDuration: 'Duration:',
                homeRozaTitle: 'Today\'s Sehri & Iftar', rozaDetails: 'Click to view fasting details', sehriLabel: 'Sehri', iftarLabel: 'Iftar',
                installApp: 'Install',
                dailySummaryTitle: 'Daily Islamic Summary', copyBtn: 'Copy',
                tools: 'Islamic Tools', tasbih: 'Tasbih', zakatCalc: 'Zakat Calculator', fitraCalc: 'Fitra Calculator', comingSoon: 'Coming Soon', prayerSchedule: 'Prayer Schedule',
                todayDateAndTime: 'Today\'s Date & Time', dua: 'Dua', kalima: 'Kalima', asmaulHusna: '99 Names', calendar: 'Calendar',
                controls: 'Controls', settings: 'Settings', changeDate: 'Date', language: 'Language', theme: 'Theme', refresh: 'Refresh', alerts: 'Alerts', compare: 'Compare',
                dailyAlerts: 'Daily Alerts', currentLocDate: 'Location & Date', fullSchedule: 'Full Schedule'
            }
        };

        const toBn = (n) => n.toString().replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);

        function formatTimeDisplay(time24) {
            if(!time24) return '--:--';
            const [h, m] = time24.split(':');
            const suffix = h >= 12 ? ' PM' : ' AM';
            const hr = h % 12 || 12;
            const res = `${hr}:${m}${suffix}`;
            return state.lang === 'bn' ? toBn(res) : res;
        }

        function getBanglaDateStr(dateObj) {
            const d = dateObj.getDate();
            const m = dateObj.getMonth();
            const y = dateObj.getFullYear();
            
            // বাংলাদেশ সরকারের সংশোধিত বর্ষপঞ্জি অনুযায়ী
            const isLeapYear = (y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0);
            
            const bMonthsBn = ["বৈশাখ", "জ্যৈষ্ঠ", "আষাঢ়", "শ্রাবণ", "ভাদ্র", "আশ্বিন", "কার্তিক", "অগ্রহায়ণ", "পৌষ", "মাঘ", "ফাল্গুন", "চৈত্র"];
            const bMonthsEn = ["Boishakh", "Joishtho", "Ashar", "Srabon", "Bhadro", "Ashwin", "Kartik", "Agrahayon", "Poush", "Magh", "Falgun", "Chaitra"];
            
            // সংশোধিত ক্যালেন্ডার অনুযায়ী প্রতিটি মাসের দিন সংখ্যা
            const bnDays = [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, isLeapYear ? 30 : 29, 30];
            
            // ইংরেজি মাসের (Jan=0, Feb=1...) কত তারিখে কোন বাংলা মাস শুরু হয়
            const gStarts = [14, 14, 15, 14, 15, 15, 16, 16, 16, 15, 14, 15]; // Adjusted standard starts
            // ইংরেজি মাসে শুরু হওয়া বাংলা মাসের ইনডেক্স
            const bMonthStarts = [9, 10, 11, 0, 1, 2, 3, 4, 5, 6, 7, 8];

            let bMonthIdx;
            let bDay;

            if (d < gStarts[m]) {
                bMonthIdx = (bMonthStarts[m] - 1 + 12) % 12;
                bDay = bnDays[bMonthIdx] - (gStarts[m] - d) + 1;
            } else {
                bMonthIdx = bMonthStarts[m];
                bDay = d - gStarts[m] + 1;
            }
            
            let bYear = y - 593;
            if (m < 3 || (m === 3 && d < 14)) {
                bYear--;
            }
            
            const bMonthName = state.lang === 'bn' ? bMonthsBn[bMonthIdx] : bMonthsEn[bMonthIdx];
            return state.lang === 'bn' ? `${toBn(bDay)} ${bMonthName} ${toBn(bYear)} বঙ্গাব্দ` : `${bDay} ${bMonthName} ${bYear} BS`;
        }

        // ==========================================
        // MASTER TIME LOOP (Centralized logic)
        // ==========================================
        let lastTickSec = -1;

        function masterTimeLoop() {
            const now = wallClock();
            const currentSec = now.getSeconds(); if(sessionStorage["bd.day"]!==now.toLocaleDateString("sv-SE")){location.reload();return}
            
            // Only update exactly when the second changes
            if (currentSec !== lastTickSec) {
                lastTickSec = currentSec;
                syncClocks(now);
                syncCountdowns(now);
            }
            
            setTimeout(masterTimeLoop,1000-Date.now()%1000);
        }

        function syncClocks(now) {
            let h = now.getHours();
            let m = now.getMinutes();
            let s = now.getSeconds();
            const ampm = h >= 12 ? 'PM' : 'AM';
            
            h = h % 12 || 12;
            
            // 1. Analog Clock Update
            const hhEl = document.getElementById('hour-hand');
            const mmEl = document.getElementById('minute-hand');
            const ssEl = document.getElementById('second-hand');
            
            if(hhEl && mmEl && ssEl) {
                const hourDeg = (h * 30) + (m * 0.5); 
                const minDeg = (m * 6) + (s * 0.1);   
                const secDeg = s * 6; 
                
                hhEl.style.transform = `rotate(${hourDeg}deg)`;
                mmEl.style.transform = `rotate(${minDeg}deg)`;
                ssEl.style.transform = `rotate(${secDeg}deg)`;
            }

            // 2. Digital Clock Update
            const timeStr = `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
            const clockEl = document.getElementById('live-clock');
            if(clockEl) {
                const finalTime = state.lang === 'bn' ? toBn(timeStr) : timeStr;
                const finalAmPm = state.lang === 'bn' ? toBn(ampm) : ampm;
                clockEl.innerHTML = `${finalTime} <span class="text-2xl md:text-3xl lg:text-2xl xl:text-3xl text-emerald-500 font-bold ml-1 tracking-normal">${finalAmPm}</span>`;
            }
        }

        function syncCountdowns(now) {
            if(!state.timings) return;
            
            if(state.selectedDate!==today()){
 for(const id of ['home-mini-timer','timer-display','sehri-countdown','iftar-countdown'])if(byId(id))byId(id).textContent='—'
 if(byId('home-mini-next-prayer'))byId('home-mini-next-prayer').textContent=tr('সময়সূচি','Schedule')
 if(byId('next-prayer-name'))byId('next-prayer-name').textContent=tr('সময়সূচি','Schedule')
 if(byId('next-prayer-time'))byId('next-prayer-time').textContent=''
 return
}
const next = findNextPrayer();
 if(!next){
  if(!state.pendingFajr)updateAll()
  return
 }
            if(state.nextPrayer?.name!==next.name)drawSchedule(next);
            
            // If the prayer changed, refresh UI blocks
            if(!state.nextPrayer || state.nextPrayer.name !== next.name) {
                state.nextPrayer = next;
                renderPrayerGrid(); 
                generateDailySummary(); 
            }

            const diff = next.date - now;
            const hrs = Math.floor(diff/3600000);
            const mins = Math.floor((diff%3600000)/60000);
            const secs = Math.floor((diff%60000)/1000);
            
            const timerStr = `${String(hrs).padStart(2,'0')}:${String(mins).padStart(2,'0')}:${String(secs).padStart(2,'0')}`;
            const finalTimerStr = state.lang === 'bn' ? toBn(timerStr) : timerStr;
            
            // Update all countdown instances
            const tDisplay = document.getElementById('timer-display');
            if(tDisplay) tDisplay.innerText = finalTimerStr;
            
            const homeTimer = document.getElementById('home-mini-timer');
            if(homeTimer) homeTimer.innerText = finalTimerStr;

            const npName = document.getElementById('next-prayer-name');
            if(npName) npName.innerText = dict[state.lang][next.name.toLowerCase()];

            const homeNextName = document.getElementById('home-mini-next-prayer');
            if(homeNextName) homeNextName.innerText = dict[state.lang][next.name.toLowerCase()];

            const npTime = document.getElementById('next-prayer-time');
            if(npTime) npTime.innerText = formatTimeDisplay(next.time);

            // Progress Bar Logic
            const total = Math.max(1000,next.date-next.start);
            const pct = Math.max(0, Math.min(100, (1 - (diff/total))*100));
            const pBar = document.getElementById('progress-bar');
            if(pBar) pBar.style.width = `${pct}%`;

            // Sehri & Iftar Update
            const [sh, sm] = state.timings.Fajr.split(':');
            const [ih, im] = state.timings.Maghrib.split(':');
            const sDate = new Date(now); sDate.setHours(sh, sm, 0);
            const iDate = new Date(now); iDate.setHours(ih, im, 0);
            
            const updateC = (elId, target) => {
                const el = document.getElementById(elId);
                if(!el) return;
                if(target > now) {
                    const d = target - now;
                    const h = Math.floor(d/3600000);
                    const m = Math.floor((d%3600000)/60000);
                    el.innerText = state.lang === 'bn' ? `${toBn(h)} ঘ ${toBn(m)} মি বাকি` : `${h}h ${m}m left`;
                } else {
                    el.innerText = dict[state.lang].ended;
                }
            };

            if(byId('fastBar'))byId('fastBar').style.width=Math.max(0,Math.min(100,(now-sDate)/(iDate-sDate)*100))+'%'
            updateC('sehri-countdown', sDate);
            updateC('iftar-countdown', iDate);
        }

        // ==========================================
        // NOTIFICATION PANEL LOGIC
        // ==========================================
        function showNotificationPanel() {
            if(!state.timings || !state.hijriDate) {
                showToast(state.lang === 'bn' ? 'তথ্য লোড হচ্ছে...' : 'Loading data...');
                return;
            }

            
            
            const content = document.getElementById('notification-content');
            
            const d = new Date(state.selectedDate+'T12:00:00');
            const dateStr = state.lang === 'bn' ? `${toBn(d.getDate())} ${d.toLocaleString('bn-BD', {month: 'long'})}, ${toBn(d.getFullYear())}` : d.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
            
            const h = state.hijriDate;
            const hijriStr = state.lang === 'bn' ? `${toBn(h.day)} ${h.month.en}, ${toBn(h.year)} হিজরি` : `${h.day} ${h.month.en}, ${h.year} AH`;

            const banglaStr = getBanglaDateStr(d);

            const nextP = state.nextPrayer ? dict[state.lang][state.nextPrayer.name.toLowerCase()] : '--';
            const nextPTime = state.nextPrayer ? formatTimeDisplay(state.nextPrayer.time) : '--';

            const html = `
                <!-- Alert 1: Next Prayer -->
                <div class="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-4 flex gap-4 items-start">
                    <div class="w-10 h-10 bg-emerald-500 text-white rounded-xl flex items-center justify-center shrink-0">
                        <i class="ph-fill ph-bell-ringing text-xl animate-pulse"></i>
                    </div>
                    <div>
                        <h4 class="font-black text-slate-800 dark:text-white text-sm md:text-base mb-1 tracking-normal">${dict[state.lang].next}</h4>
                        <p class="text-xs md:text-sm text-slate-600 dark:text-slate-300 tracking-normal">${state.lang === 'bn' ? 'আপনার পরবর্তী ইবাদত' : 'Your next prayer is'} <strong class="text-emerald-600 dark:text-emerald-400">${nextP}</strong> ${state.lang === 'bn' ? 'ওয়াক্ত শুরু হবে' : 'starting at'} <span class="bn-number font-bold text-emerald-600 dark:text-emerald-400">${nextPTime}</span></p>
                    </div>
                </div>

                <!-- Info: Location & Date (Updated with 3 Dates) -->
                <div class="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-4 border border-slate-200 dark:border-slate-700">
                    <h4 class="text-[11px] md:text-xs font-black uppercase tracking-widest text-slate-500 mb-3 flex items-center gap-1.5">
                        <i class="ph-fill ph-map-pin"></i> ${dict[state.lang].currentLocDate}
                    </h4>
                    <div class="space-y-2.5">
                        <p class="font-bold text-sm text-slate-800 dark:text-slate-200 tracking-normal flex items-center gap-2"><i class="ph-fill ph-crosshair text-emerald-500"></i> ${escapePlace()}</p>
                        <div class="h-px w-full bg-slate-200 dark:bg-slate-700/80 my-1"></div>
                        <p class="text-xs text-slate-600 dark:text-slate-300 tracking-normal flex items-center gap-2"><i class="ph-fill ph-calendar-blank text-emerald-500 text-sm"></i> ${dateStr}</p>
                        <p class="text-xs text-slate-600 dark:text-slate-300 tracking-normal flex items-center gap-2"><i class="ph-fill ph-moon-stars text-emerald-500 text-sm"></i> ${hijriStr}</p>
                        <p class="text-xs text-slate-600 dark:text-slate-300 tracking-normal flex items-center gap-2"><i class="ph-fill ph-leaf text-emerald-500 text-sm"></i> ${banglaStr}</p>
                    </div>
                </div>

                <!-- Info: Fasting -->
                <div class="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-4 border border-slate-200 dark:border-slate-700">
                    <h4 class="text-[11px] md:text-xs font-black uppercase tracking-widest text-slate-500 mb-3 flex items-center gap-1.5">
                        <i class="ph-fill ph-moon-stars"></i> ${dict[state.lang].roza}
                    </h4>
                    <div class="grid grid-cols-2 gap-3">
                        <div class="bg-white dark:bg-[#0f172a] p-3 rounded-xl border border-slate-100 dark:border-slate-700/50">
                            <p class="text-[10px] md:text-xs text-slate-500 font-bold mb-1 tracking-normal">${dict[state.lang].sehriLabel}</p>
                            <p class="font-black text-emerald-600 dark:text-emerald-400 bn-number tracking-normal">${formatTimeDisplay(state.timings.Fajr)}</p>
                        </div>
                        <div class="bg-white dark:bg-[#0f172a] p-3 rounded-xl border border-slate-100 dark:border-slate-700/50">
                            <p class="text-[10px] md:text-xs text-slate-500 font-bold mb-1 tracking-normal">${dict[state.lang].iftarLabel}</p>
                            <p class="font-black text-emerald-600 dark:text-emerald-400 bn-number tracking-normal">${formatTimeDisplay(state.timings.Maghrib)}</p>
                        </div>
                    </div>
                </div>

                <!-- Info: Prayer Schedule -->
                <div class="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-4 border border-slate-200 dark:border-slate-700">
                    <h4 class="text-[11px] md:text-xs font-black uppercase tracking-widest text-slate-500 mb-3 flex items-center gap-1.5">
                        <i class="ph-fill ph-clock"></i> ${dict[state.lang].fullSchedule}
                    </h4>
                    <ul class="space-y-2 text-xs md:text-sm tracking-normal">
                        <li class="flex justify-between items-center py-1"><span class="text-slate-600 dark:text-slate-300 font-bold">${dict[state.lang].fajr}</span> <span class="font-black bn-number text-emerald-600 dark:text-emerald-400">${formatTimeDisplay(state.timings.Fajr)}</span></li>
                        <li class="flex justify-between items-center py-1"><span class="text-slate-600 dark:text-slate-300 font-bold">${dict[state.lang].dhuhr}</span> <span class="font-black bn-number text-slate-800 dark:text-slate-200">${formatTimeDisplay(state.timings.Dhuhr)}</span></li>
                        <li class="flex justify-between items-center py-1"><span class="text-slate-600 dark:text-slate-300 font-bold">${dict[state.lang].asr}</span> <span class="font-black bn-number text-slate-800 dark:text-slate-200">${formatTimeDisplay(state.timings.Asr)}</span></li>
                        <li class="flex justify-between items-center py-1"><span class="text-slate-600 dark:text-slate-300 font-bold">${dict[state.lang].maghrib}</span> <span class="font-black bn-number text-emerald-600 dark:text-emerald-400">${formatTimeDisplay(state.timings.Maghrib)}</span></li>
                        <li class="flex justify-between items-center py-1"><span class="text-slate-600 dark:text-slate-300 font-bold">${dict[state.lang].isha}</span> <span class="font-black bn-number text-slate-800 dark:text-slate-200">${formatTimeDisplay(state.timings.Isha)}</span></li>
                    </ul>
                </div>
            `;

            content.innerHTML = html;if(state.selectedDate!==today()||!state.nextPrayer)content.firstElementChild.remove();
openBox('alerts')
}
        function updateUITexts() {
            const setTxt = (id, text) => { const el = document.getElementById(id); if (el) el.innerText = text; };
            const setPlc = (id, text) => { const el = document.getElementById(id); if (el) el.placeholder = text; };

            const langText = state.lang === 'bn' ? 'EN' : 'BN';
            const langLabelHome = document.getElementById('lang-label-home');
            if(langLabelHome) langLabelHome.innerText = langText;
            
            const locSearchHomeTop = document.getElementById('loc-search-home-top');
            if(locSearchHomeTop) locSearchHomeTop.placeholder = dict[state.lang].searchLoc;
            const locSearchMenu = document.getElementById('loc-search-menu');
            if(locSearchMenu) locSearchMenu.placeholder = dict[state.lang].searchLoc;
            const locSearchHomeGrid = document.getElementById('loc-search-home-grid');
            if(locSearchHomeGrid) locSearchHomeGrid.placeholder = dict[state.lang].searchLoc;
            
            setTxt('tab-home', dict[state.lang].home);
            setTxt('tab-namaz', dict[state.lang].prayers);
            setTxt('tab-roza', dict[state.lang].roza);
            setTxt('tab-quran', dict[state.lang].quran);
            setTxt('tab-hadith', dict[state.lang].hadith);

            setPlc('quran-search', dict[state.lang].searchSurah);

            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if(dict[state.lang][key]) {
                    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                        el.placeholder = dict[state.lang][key];
                    } else {
                        el.innerText = dict[state.lang][key];
                    }
                }
            });
        }

        async function handleSearch(inputId) {
            const inputEl = document.getElementById(inputId);
            if (!inputEl || !inputEl.value) return;
            const input = inputEl.value;
            
            const icon = inputEl.parentElement.querySelector('i');
            if(icon) icon.className = 'ph ph-spinner animate-spin text-emerald-500 dark:text-emerald-400 text-base md:text-lg ml-2';

            try {
                const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(input)}`);
                const data = await res.json();
                if (data.length > 0) {
                    state.lat = data[0].lat;
                    state.lng = data[0].lon;
                    state.location = data[0].display_name.split(',')[0];
                    await updateAll();byId("prefs").close();
                    showToast(state.lang === 'bn' ? "অবস্থান আপডেট করা হয়েছে" : "Location Updated");
                } else {
                    showToast(state.lang === 'bn' ? "স্থানটি পাওয়া যায়নি" : "Location not found");
                }
            } catch (e) {
                console.error(e);
                showToast(state.lang === 'bn' ? "সার্চ করতে সমস্যা হয়েছে" : "Search failed");
            } finally {
                if(icon) icon.className = 'ph ph-magnifying-glass text-emerald-500 dark:text-emerald-400 text-base md:text-lg ml-2';
            }
        }

        let timingRequest=0
async function updateAll() {
 const token=++timingRequest
 const selected=state.selectedDate
 state.timings=state.nextPrayer=state.tomorrowFajr=null
 state.pendingFajr=false
 document.body.classList.add('timing-loading')
 document.body.classList.toggle('historical',selected!==today())
 if(byId('returnToday'))byId('returnToday').hidden=selected===today()
 sessionStorage.setItem('bd.place',JSON.stringify([state.lat,state.lng,state.location]))
 sessionStorage.setItem('bd.date',state.selectedDate);sessionStorage['bd.day']=today()
 byId('retry').hidden=true
 updateHero()
 dailyPanel()
 updateDatesDisplay(null)
 loadEvents()

            const date = state.selectedDate.split('-').reverse().join('-');
            const url = `https://api.aladhan.com/v1/timings/${date}?latitude=${state.lat}&longitude=${state.lng}&method=${localStorage.getItem("bd.method")||2}&school=${localStorage.getItem("bd.school")||0}`;
            
            try {
                const res=await fetch(url,{signal:AbortSignal.timeout(15000)})
                const {data}=await res.json()
                if(token!==timingRequest)return
                const wasToday=selected===today()
                if(data.meta?.timezone){
                 zone=data.meta.timezone
                 sessionStorage['bd.zone']=zone
                 sessionStorage['bd.day']=today()
                 if(wasToday&&selected!==today()){handleDateChange(today());return}
                }
                state.timings=data.timings
                state.hijriDate=data.date.hijri
                state.nextPrayer=findNextPrayer()
                if(!state.nextPrayer&&selected===today()){
                 state.pendingFajr=true
                 const tomorrow=new Date(selected+'T12:00:00')
                 tomorrow.setDate(tomorrow.getDate()+1)
                 const nextDate=tomorrow.toLocaleDateString('sv-SE').split('-').reverse().join('-')
                 try{
                  const result=await fetch(url.replace('/'+date+'?','/'+nextDate+'?'),{signal:AbortSignal.timeout(10000)})
                  const nextData=await result.json()
                  if(token!==timingRequest)return
                  state.tomorrowFajr=nextData.data.timings.Fajr
                  state.nextPrayer=findNextPrayer()
                 }catch{
                  if(token!==timingRequest)return
                  byId('retry').hidden=false
                  document.body.classList.add('historical')
                  for(const id of ['home-mini-next-prayer','next-prayer-name'])if(byId(id))byId(id).textContent='—'
                 }
                }
                document.body.classList.remove('timing-loading')
                drawSchedule(state.nextPrayer)
                const title=byId('next-prayer-label')||document.querySelector('[data-en="Next prayer"]')
                if(title)title.textContent=state.nextPrayer?.tomorrow?tr('আগামীকাল','Tomorrow'):tr('পরবর্তী নামাজ','Next prayer')
                renderPrayerGrid();
                updateFastingInfo();
                updateHero();
                updateDatesDisplay(data.date);
                generateDailySummary(); 
                
                // Manual sync call to immediately reflect updates instead of waiting for timer tick
                syncCountdowns(wallClock());

 
            } catch(e) { console.error(e); if(token===timingRequest)byId('retry').hidden=false; }
        }

const calendarCache=new Map()
let calendarVersion=0
function yearData(year){
 const key=[year,state.lat,state.lng,localStorage['bd.method'],localStorage['bd.school']].join('/')
 if(!calendarCache.has(key)){
  const req=fetch(`https://api.aladhan.com/v1/calendar/${year}?latitude=${state.lat}&longitude=${state.lng}&method=${localStorage['bd.method']||2}&school=${localStorage['bd.school']||0}`)
   .then(r=>r.json()).then(result=>{
    if(result.code!==200)throw Error()
    return Object.values(result.data).flat()
   }).catch(e=>{calendarCache.delete(key);throw e})
  calendarCache.set(key,req)
 }
 return calendarCache.get(key)
}
function changeMonth(step){
 const d=new Date(state.selectedDate+'T12:00:00')
 d.setDate(1)
 d.setMonth(d.getMonth()+step)
 handleDateChange(d.toLocaleDateString('sv-SE'))
}
async function loadEvents(){
 const grid=byId('monthGrid'), events=byId('events-list')
 if(!grid)return
 const request=++calendarVersion
 const selected=state.selectedDate
 const [year,month]=selected.split('-').map(Number)
 const date=new Date(year,month-1,1)
 const locale=tr('bn-BD','en-GB')
 byId('monthName').textContent=date.toLocaleDateString(locale,{month:'long',year:'numeric'})
 byId('chosen').textContent=getBanglaDateStr(new Date(selected+'T12:00:00'))
 grid.replaceChildren()
 events.textContent=tr('লোড হচ্ছে…','Loading…')
 try{
  const days=await yearData(year)
  if(request!==calendarVersion)return
  for(const name of tr(['রবি','সোম','মঙ্গল','বুধ','বৃহঃ','শুক্র','শনি'],['Sun','Mon','Tue','Wed','Thu','Fri','Sat'])){
   const b=document.createElement('b');b.textContent=name;grid.append(b)
  }
  const key=d=>d.date.gregorian.date.split('-').reverse().join('-')
  const hijri=d=>[tr(toBn(d.date.hijri.day),d.date.hijri.day),d.date.hijri.month.en,d.date.hijri.year].join(' ')
  for(const day of days.filter(d=>+d.date.gregorian.month.number===month)){
   const id=key(day), h=day.date.hijri
   const button=document.createElement('button')
   if(+day.date.gregorian.day===1)button.style.gridColumnStart=date.getDay()+1
   button.textContent=tr(toBn(+day.date.gregorian.day),+day.date.gregorian.day)
   const small=document.createElement('small')
   small.textContent=tr(toBn(+h.day),+h.day)
   button.append(small)
   button.title=hijri(day);if(id===today())button.classList.add('today')
   if(h.holidays.length)button.classList.add('occasion')
   if(id===selected){
    button.setAttribute('aria-current','date')
    byId('chosen').textContent+=' · '+hijri(day)
   }
   button.onclick=()=>handleDateChange(id)
   grid.append(button)
  }
  const upcoming=all=>all.filter(d=>key(d)>=selected&&d.date.hijri.holidays.length)
  let upcomingDays=upcoming(days)
  if(upcomingDays.length<5)upcomingDays.push(...upcoming(await yearData(year+1)))
  if(request!==calendarVersion)return
  events.replaceChildren()
  for(const day of upcomingDays.slice(0,5)){
   const item=document.createElement('button')
   item.className='eventRow'
   item.textContent=day.date.hijri.holidays.join(' · ')
   const when=document.createElement('small')
   when.textContent=day.date.gregorian.date+' · '+hijri(day)
   item.append(when)
   item.onclick=()=>handleDateChange(key(day))
   events.append(item)
  }
  if(!upcomingDays.length)events.textContent=tr('ইভেন্ট পাওয়া যায়নি','No events')
 }catch{
  if(request!==calendarVersion)return
  events.replaceChildren()
  const retry=document.createElement('button')
  retry.textContent=tr('আবার চেষ্টা করুন','Retry')
  retry.onclick=loadEvents
  events.append(retry)
 }
}
        async function loadAsmaulHusna() {
            const grid = document.getElementById('names-grid');
            if(!grid || state.namesLoaded) return;
            try {
                const res = await fetch('https://api.aladhan.com/v1/asmaAlHusna');
                const data = await res.json();
                
                grid.innerHTML = data.data.map(n => `
                    <div class="glass-morphism rounded-2xl p-5 text-center hover:scale-105 transition-transform flex flex-col items-center justify-center gap-2 border border-slate-200 dark:border-slate-800/50 shadow-sm">
                        <div class="w-8 h-8 bg-emerald-500/10 text-emerald-600 rounded-full flex items-center justify-center font-black bn-number text-xs mb-1 tracking-normal">${state.lang === 'bn' ? toBn(n.number) : n.number}</div>
                        <h3 class="text-2xl md:text-3xl font-arabic text-emerald-600 dark:text-emerald-400 mb-1">${n.name}</h3>
                        <h4 class="font-black text-slate-800 dark:text-white text-sm md:text-base tracking-normal">${n.transliteration}</h4>
                        <p class="text-[10px] md:text-xs text-slate-500 font-bold uppercase tracking-normal">${n.en.meaning}</p>
                    </div>
                `).join('');
                state.namesLoaded = true;filterNames(document.querySelector('.filterNames').value);
            } catch(e) {
                grid.innerHTML = '<p class="text-red-500 col-span-full text-center font-bold tracking-normal">Failed to load 99 Names API.</p>';
            }
        }

        function findNextPrayer() {
            if(!state.timings) return null;
            const now = wallClock();
            const schedule = [
                { name: 'Fajr', time: state.timings.Fajr },
                { name: 'Dhuhr', time: state.timings.Dhuhr },
                { name: 'Asr', time: state.timings.Asr },
                { name: 'Maghrib', time: state.timings.Maghrib },
                { name: 'Isha', time: state.timings.Isha }
            ];

            let start = new Date(now);start.setHours(0,0,0,0)
            for(const prayer of schedule){
                const [h,m]=prayer.time.split(':')
                const date=new Date(now);date.setHours(h,m,0,0)
                if(date>now)return {...prayer,date,start}
                start=date
            }
            if(!state.tomorrowFajr)return null
            const [h,m]=state.tomorrowFajr.split(':')
            const date=new Date(now);date.setDate(date.getDate()+1);date.setHours(h,m,0,0)
            return {name:'Fajr',time:state.tomorrowFajr,date,start,tomorrow:true}
        }

        function updateDatesDisplay(dateData) {
            const d = new Date(state.selectedDate+'T12:00:00');
            
            const daysBn = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'];
            const monthsBn = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
            const grStrBn = `${daysBn[d.getDay()]}, ${toBn(d.getDate())} ${monthsBn[d.getMonth()]}, ${toBn(d.getFullYear())}`;
            const grStrEn = d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
            
            const grFinalText = state.lang === 'bn' ? grStrBn : grStrEn;
            
            const gregorianEl = document.getElementById('date-gregorian');
            if(gregorianEl) gregorianEl.innerText = grFinalText;

            const banglaFinalText = getBanglaDateStr(d);
            const banglaEl = document.getElementById('date-bangla');
            if(banglaEl) banglaEl.innerText = banglaFinalText;

            let hijriFinalText = '--';
            if(dateData && dateData.hijri) {
                const h = dateData.hijri;
                const hijriMonthsBn = {
                    "Muharram": "মহররম", "Safar": "সফর", "Rabi' al-awwal": "রবিউল আউয়াল", "Rabi' al-thani": "রবিউস সানি",
                    "Jumada al-awwal": "জমাদিউল আউয়াল", "Jumada al-thani": "জমাদিউস সানি", "Rajab": "রজব", "Sha'ban": "শাবান",
                    "Ramadan": "রমজান", "Shawwal": "শাওয়াল", "Dhu al-Qi'dah": "জিলকদ", "Dhu al-Hijjah": "জিলহজ"
                };
                const monthBn = hijriMonthsBn[h.month.en] || h.month.en;
                const hijriStrBn = `${toBn(h.day)} ${monthBn}, ${toBn(h.year)} হিজরি`;
                const hijriStrEn = `${h.day} ${h.month.en}, ${h.year} AH`;
                
                hijriFinalText = state.lang === 'bn' ? hijriStrBn : hijriStrEn;
                
                const hijriEl = document.getElementById('date-hijri');
                if(hijriEl) hijriEl.innerText = hijriFinalText;
            }

            const headerDateEl = document.getElementById('header-date-display');
            if(headerDateEl) {
                headerDateEl.innerText = grFinalText;
            }
        }

        function renderPrayerGrid() {
            if(!state.timings)return;
            const containerG2 = document.getElementById('namaz-page-grid');
            if(!containerG2) return;
            
            const list = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
            const icons = { Fajr: 'ph-fill ph-cloud-sun', Sunrise: 'ph-fill ph-sun-horizon', Dhuhr: 'ph-fill ph-sun', Asr: 'ph-fill ph-cloud-sun', Maghrib: 'ph-fill ph-moon-stars', Isha: 'ph-fill ph-moon' };
            
            const html = list.map(p => {
                const isNext = state.selectedDate===today()&&!state.nextPrayer?.tomorrow&&state.nextPrayer && state.nextPrayer.name === p;
                const activeClasses = isNext ? 'border-emerald-500 bg-emerald-500/10 shadow-lg shadow-emerald-500/20 transform scale-105' : 'border-transparent bg-white/50 dark:bg-white/5 hover:border-emerald-500/30 hover:scale-105';
                
                return `
                <div class="rounded-[1rem] md:rounded-[2rem] p-3 md:p-5 flex flex-col items-center gap-2 md:gap-3 transition-all duration-300 border-2 ${activeClasses}">
                    <span class="text-[10px] md:text-xs font-black uppercase tracking-normal text-slate-500 dark:text-slate-400">${dict[state.lang][p.toLowerCase()]}</span>
                    <i class="${icons[p]} text-2xl md:text-4xl text-emerald-500 ${isNext ? 'animate-pulse' : ''}"></i>
                    <span class="text-sm md:text-xl font-black bn-number text-slate-800 dark:text-white tracking-normal">${formatTimeDisplay(state.timings[p])}</span>
                </div>
                `;
            }).join('');

            containerG2.innerHTML = html;
        }

        function updateFastingInfo() {
            if(!state.timings)return;
            const sehriVal = document.getElementById('sehri-val');
            const iftarVal = document.getElementById('iftar-val');
            const fastDur = document.getElementById('fasting-duration');
            
            const homeSehri = document.getElementById('home-roza-sehri');
            const homeIftar = document.getElementById('home-roza-iftar');
            
            if(sehriVal) sehriVal.innerText = formatTimeDisplay(state.timings.Fajr);
            if(iftarVal) iftarVal.innerText = formatTimeDisplay(state.timings.Maghrib);
            
            if(homeSehri) homeSehri.innerText = formatTimeDisplay(state.timings.Fajr);
            if(homeIftar) homeIftar.innerText = formatTimeDisplay(state.timings.Maghrib);
            
            if(fastDur) {
                const s = state.timings.Fajr.split(':');
                const i = state.timings.Maghrib.split(':');
                const diff = (new Date(0,0,0,i[0],i[1]) - new Date(0,0,0,s[0],s[1])) / 1000 / 60;
                const h = Math.floor(diff/60);
                const m = diff % 60;
                const durTxt = state.lang === 'bn' ? `${toBn(h)} ঘণ্টা ${toBn(m)} মিনিট` : `${h} hours ${m} mins`;
                fastDur.innerText = durTxt;
            }
        }

        function updateHero() {
            const locText = state.location;
            const locDisplay = document.getElementById('loc-display');
            if(locDisplay) locDisplay.querySelector('span').innerText = locText;
            
            const npLabel = document.getElementById('next-prayer-label');
            if(npLabel)npLabel.textContent=state.nextPrayer?.tomorrow?tr('আগামীকাল','Tomorrow'):dict[state.lang].next;
            
            const headerLocEl = document.getElementById('header-location-display');
            if(headerLocEl) headerLocEl.innerText = locText;
        }

        function generateDailySummary() {
            const container = document.getElementById('summary-content');
            if (!container || !state.timings || !state.hijriDate) return;

            const loc = escapePlace();
            const h = state.hijriDate;
            const d = new Date(state.selectedDate+'T12:00:00');
            
            const daysBn = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'];
            const monthsBn = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
            const grStrBn = `${toBn(d.getDate())} ${monthsBn[d.getMonth()]}, ${toBn(d.getFullYear())}`;
            const grStrEn = d.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
            const dateStr = state.lang === 'bn' ? grStrBn : grStrEn;
            
            const hijriMonthsBn = {
                "Muharram": "মহররম", "Safar": "সফর", "Rabi' al-awwal": "রবিউল আউয়াল", "Rabi' al-thani": "রবিউস সানি",
                "Jumada al-awwal": "জমাদিউল আউয়াল", "Jumada al-thani": "জমাদিউস সানি", "Rajab": "রজব", "Sha'ban": "শাবান",
                "Ramadan": "রমজান", "Shawwal": "শাওয়াল", "Dhu al-Qi'dah": "জিলকদ", "Dhu al-Hijjah": "জিলহজ"
            };
            const hMonthBn = hijriMonthsBn[h.month.en] || h.month.en;
            const hijriStrBn = `${toBn(h.day)} ${hMonthBn}, ${toBn(h.year)} হিজরি`;
            const hijriStrEn = `${h.day} ${h.month.en}, ${h.year} AH`;
            const hijriFinal = state.lang === 'bn' ? hijriStrBn : hijriStrEn;

            const banglaFinal = getBanglaDateStr(d);

            const sehri = formatTimeDisplay(state.timings.Fajr);
            const iftar = formatTimeDisplay(state.timings.Maghrib);
            const nextP = state.nextPrayer ? dict[state.lang][state.nextPrayer.name.toLowerCase()] : '--';
            const nextPTime = state.nextPrayer ? formatTimeDisplay(state.nextPrayer.time) : '--';

            const now = wallClock();
            let hr = now.getHours(); let min = now.getMinutes(); let ampm = hr >= 12 ? 'PM' : 'AM';
            hr = hr % 12 || 12;
            const timeStr = state.lang === 'bn' ? toBn(`${String(hr).padStart(2,'0')}:${String(min).padStart(2,'0')} ${ampm}`) : `${String(hr).padStart(2,'0')}:${String(min).padStart(2,'0')} ${ampm}`;

            let html = '';
            let plainText = '';

            if (state.lang === 'bn') {
                plainText = `📰 আজকের ইসলামিক বুলেটিন - ${loc}\nতারিখ: ${dateStr} | ${hijriFinal} | ${banglaFinal}\n\nপ্রিয় ধর্মপ্রাণ ভাই ও বোনেরা, আসসালামু আলাইকুম।\n\nযারা আজ রোজা রাখছেন, তাদের জন্য সেহরির শেষ সময় নির্ধারিত হয়েছে ${sehri}-এ। সারাদিন সিয়াম সাধনার পর ইফতারের সময় শুরু হবে ${iftar}-এ। আল্লাহ আপনাদের সিয়ামকে সহজ করুন।\n\nআপনার পরবর্তী ইবাদত হলো ${nextP} নামাজ, যার ওয়াক্ত শুরু হবে ${nextPTime}-এ। কাজের ফাঁকে সময় বের করে আল্লাহর সান্নিধ্যে যাওয়ার প্রস্তুতি নিন।\n\nনামাজের সময়সূচী:\nফজর: ${formatTimeDisplay(state.timings.Fajr)}\nযোহর: ${formatTimeDisplay(state.timings.Dhuhr)}\nআসর: ${formatTimeDisplay(state.timings.Asr)}\nমাগরিব: ${formatTimeDisplay(state.timings.Maghrib)}\nএশা: ${formatTimeDisplay(state.timings.Isha)}\n\n💡 আজকের বার্তা: "সময়ের সঠিক ব্যবহার মুমিনের অন্যতম বৈশিষ্ট্য। আল্লাহ আমাদের আজকের দিনটিকে বরকতময় করুন এবং প্রতিটি নেক আমল কবুল করে নিন। আমিন।"`;

                html = `
                    <!-- Organized Newspaper Style Header -->
                    <div class="flex flex-col md:flex-row md:justify-between md:items-end border-b-2 border-slate-800 dark:border-slate-300 pb-5 mb-6 gap-4">
                        <div class="text-center md:text-left">
                            <span class="inline-block px-3 py-1 bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-900 text-[10px] font-black uppercase tracking-normal mb-3 rounded-md shadow-sm">Daily Bulletin</span>
                            <h3 class="text-2xl md:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white leading-tight tracking-normal">আজকের ইসলামিক বুলেটিন</h3>
                        </div>
                        <div class="flex flex-col items-center md:items-end text-[11px] md:text-xs font-bold text-slate-500 dark:text-slate-400 gap-2">
                            <span class="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 px-3 py-1.5 rounded-lg mb-1"><i class="ph-fill ph-map-pin text-emerald-500"></i> ${loc}</span>
                            <div class="flex flex-wrap items-center gap-2 md:gap-3 justify-center md:justify-end">
                                <span class="flex items-center gap-1.5"><i class="ph-fill ph-calendar-blank"></i> <span class="tracking-normal">${dateStr}</span></span>
                                <span class="opacity-50 hidden sm:inline">|</span>
                                <span class="flex items-center gap-1.5"><i class="ph-fill ph-moon-stars"></i> <span class="tracking-normal">${hijriFinal}</span></span>
                                <span class="opacity-50 hidden sm:inline">|</span>
                                <span class="flex items-center gap-1.5"><i class="ph-fill ph-leaf"></i> <span class="tracking-normal">${banglaFinal}</span></span>
                            </div>
                        </div>
                    </div>

                    <!-- Newspaper Body Layout -->
                    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
                        
                        <!-- Main Story Column -->
                        <div class="lg:col-span-7 xl:col-span-8 flex flex-col gap-6">
                            <p class="text-sm md:text-base font-medium text-slate-700 dark:text-slate-300 leading-relaxed text-justify tracking-normal">
                                <span class="text-4xl md:text-5xl font-black text-emerald-600 dark:text-emerald-400 float-left mr-2 leading-none mt-1">প্রি</span>য় ধর্মপ্রাণ ভাই ও বোনেরা, আসসালামু আলাইকুম। আজ খ্রিষ্টীয় বর্ষপঞ্জি অনুযায়ী <strong>${dateStr}</strong>, হিজরি <strong>${hijriFinal}</strong> এবং বঙ্গাব্দ <strong>${banglaFinal}</strong>। আপনার এলাকার জন্য আজকের দ্বীনি সময়সূচী ও অন্যান্য গুরুত্বপূর্ণ তথ্য নিচে বিস্তারিত তুলে ধরা হলো।
                            </p>
                            
                            <!-- Highlighted Info Cards -->
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div class="bg-white dark:bg-[#0f172a] p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm relative overflow-hidden group">
                                    <div class="absolute -right-4 -bottom-4 opacity-[0.03] dark:opacity-5 group-hover:scale-110 transition-transform"><i class="ph-fill ph-sun-horizon text-7xl"></i></div>
                                    <div class="flex items-center gap-3 mb-2">
                                        <div class="w-8 h-8 bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center"><i class="ph-bold ph-sun-horizon"></i></div>
                                        <h4 class="font-bold text-slate-800 dark:text-slate-200 text-sm tracking-normal">সেহরির শেষ সময়</h4>
                                    </div>
                                    <p class="text-2xl font-black bn-number text-emerald-600 dark:text-emerald-400 pl-11 tracking-normal">${sehri}</p>
                                </div>
                                
                                <div class="bg-white dark:bg-[#0f172a] p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm relative overflow-hidden group">
                                    <div class="absolute -right-4 -bottom-4 opacity-[0.03] dark:opacity-5 group-hover:scale-110 transition-transform"><i class="ph-fill ph-moon-stars text-7xl"></i></div>
                                    <div class="flex items-center gap-3 mb-2">
                                        <div class="w-8 h-8 bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center"><i class="ph-bold ph-moon-stars"></i></div>
                                        <h4 class="font-bold text-slate-800 dark:text-slate-200 text-sm tracking-normal">ইফতারের সময়</h4>
                                    </div>
                                    <p class="text-2xl font-black bn-number text-emerald-600 dark:text-emerald-400 pl-11 tracking-normal">${iftar}</p>
                                </div>
                            </div>
                            
                            <div class="bg-gradient-to-r from-emerald-500/10 to-transparent dark:from-emerald-500/20 dark:to-transparent p-5 border-l-4 border-emerald-500 rounded-r-2xl flex items-start gap-4 mt-2">
                                <div class="mt-1"><i class="ph-fill ph-bell-ringing text-2xl text-emerald-500 animate-pulse"></i></div>
                                <div>
                                    <p class="text-sm md:text-base font-bold text-slate-800 dark:text-white mb-1 tracking-normal">পরবর্তী ইবাদতের প্রস্তুতি</p>
                                    <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed tracking-normal">আপনার পরবর্তী ইবাদত <strong class="text-emerald-600 dark:text-emerald-400">${nextP}</strong> নামাজ। ওয়াক্ত শুরু হবে <strong class="bn-number bg-white dark:bg-slate-800 px-2 py-0.5 rounded text-emerald-600 dark:text-emerald-400 shadow-sm">${nextPTime}</strong>-এ। কাজের ফাঁকে সময় বের করে আল্লাহর সান্নিধ্যে যাওয়ার প্রস্তুতি গ্রহণ করুন।</p>
                                </div>
                            </div>
                        </div>

                        <!-- Sidebar Schedule Column -->
                        <div class="lg:col-span-5 xl:col-span-4 mt-6 lg:mt-0">
                            <div class="bg-slate-50 dark:bg-[#0f172a]/50 rounded-[1.5rem] p-6 border border-slate-200 dark:border-slate-700 h-full shadow-inner relative overflow-hidden">
                                <div class="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-bl-full pointer-events-none"></div>
                                <h4 class="text-xs font-black uppercase tracking-normal text-slate-500 mb-6 text-center border-b border-slate-200 dark:border-slate-700/80 pb-4 flex items-center justify-center gap-2">
                                    <i class="ph-fill ph-clock-countdown text-emerald-500 text-lg"></i> আজকের সময়সূচী
                                </h4>
                                <ul class="space-y-4 tracking-normal">
                                    <li class="flex justify-between items-center text-sm md:text-base"><span class="text-slate-600 dark:text-slate-300 font-bold flex items-center gap-2.5"><i class="ph-fill ph-cloud-sun text-slate-400 dark:text-slate-500 text-lg"></i> ফজর</span><span class="font-black bn-number text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg">${formatTimeDisplay(state.timings.Fajr)}</span></li>
                                    
                                    <li class="flex justify-between items-center text-sm md:text-base border-t border-slate-200 dark:border-slate-700/50 pt-4"><span class="text-slate-600 dark:text-slate-300 font-bold flex items-center gap-2.5"><i class="ph-fill ph-sun text-slate-400 dark:text-slate-500 text-lg"></i> যোহর</span><span class="font-black bn-number text-slate-800 dark:text-slate-200">${formatTimeDisplay(state.timings.Dhuhr)}</span></li>
                                    
                                    <li class="flex justify-between items-center text-sm md:text-base border-t border-slate-200 dark:border-slate-700/50 pt-4"><span class="text-slate-600 dark:text-slate-300 font-bold flex items-center gap-2.5"><i class="ph-fill ph-cloud-sun text-slate-400 dark:text-slate-500 text-lg"></i> আসর</span><span class="font-black bn-number text-slate-800 dark:text-slate-200">${formatTimeDisplay(state.timings.Asr)}</span></li>
                                    
                                    <li class="flex justify-between items-center text-sm md:text-base border-t border-slate-200 dark:border-slate-700/50 pt-4"><span class="text-slate-600 dark:text-slate-300 font-bold flex items-center gap-2.5"><i class="ph-fill ph-moon-stars text-slate-400 dark:text-slate-500 text-lg"></i> মাগরিব</span><span class="font-black bn-number text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg">${formatTimeDisplay(state.timings.Maghrib)}</span></li>
                                    
                                    <li class="flex justify-between items-center text-sm md:text-base border-t border-slate-200 dark:border-slate-700/50 pt-4"><span class="text-slate-600 dark:text-slate-300 font-bold flex items-center gap-2.5"><i class="ph-fill ph-moon text-slate-400 dark:text-slate-500 text-lg"></i> এশা</span><span class="font-black bn-number text-slate-800 dark:text-slate-200">${formatTimeDisplay(state.timings.Isha)}</span></li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <!-- Beautiful Daily Message Bottom -->
                    <div class="mt-8 md:mt-10 bg-gradient-to-r from-emerald-500/10 via-teal-500/5 to-transparent dark:from-emerald-500/20 dark:via-teal-500/10 border border-emerald-200 dark:border-emerald-800/50 rounded-[1.5rem] p-5 md:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 md:gap-5 relative overflow-hidden group">
                        <div class="absolute -right-6 -bottom-6 opacity-5 group-hover:scale-110 transition-transform duration-700 pointer-events-none">
                            <i class="ph-fill ph-flower-lotus text-[8rem]"></i>
                        </div>
                        <div class="w-12 h-12 md:w-14 md:h-14 bg-emerald-500 text-white rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-emerald-500/30 relative z-10">
                            <i class="ph-fill ph-hands-praying text-2xl md:text-3xl"></i>
                        </div>
                        <div class="relative z-10">
                            <h5 class="text-[10px] md:text-xs font-black text-emerald-600 dark:text-emerald-500 mb-1.5 uppercase tracking-normal">আজকের বার্তা</h5>
                            <p class="text-sm md:text-base font-bold text-slate-700 dark:text-slate-200 leading-relaxed italic tracking-normal">"সময়ের সঠিক ব্যবহার মুমিনের অন্যতম বৈশিষ্ট্য। আল্লাহ সুবহানাহু ওয়া তা'আলা আমাদের আজকের দিনটিকে বরকতময় করুন এবং প্রতিটি নেক আমল কবুল করে নিন। আমিন।"</p>
                        </div>
                    </div>
                `;
            } else {
                plainText = `📰 Today's Islamic Bulletin - ${loc}\nDate: ${dateStr} | ${hijriFinal} | ${banglaFinal}\n\nAssalamu Alaikum.\n\nFor those observing fast today, the pre-dawn meal (Sehri) ends at ${sehri}. After a day of spiritual dedication, Iftar time will begin at ${iftar}. May Allah make your fast easy.\n\nPlease prepare for your next prayer, ${nextP}, which will commence at ${nextPTime}. Try to establish your prayer on time.\n\nPrayer Schedule:\nFajr: ${formatTimeDisplay(state.timings.Fajr)}\nDhuhr: ${formatTimeDisplay(state.timings.Dhuhr)}\nAsr: ${formatTimeDisplay(state.timings.Asr)}\nMaghrib: ${formatTimeDisplay(state.timings.Maghrib)}\nIsha: ${formatTimeDisplay(state.timings.Isha)}\n\n💡 Message of the Day: "A believer values their time. May Allah bless our day, accept our sincere prayers, and grant us peace. Ameen."`;

                html = `
                    <!-- Organized Newspaper Style Header -->
                    <div class="flex flex-col md:flex-row md:justify-between md:items-end border-b-2 border-slate-800 dark:border-slate-300 pb-5 mb-6 gap-4">
                        <div class="text-center md:text-left">
                            <span class="inline-block px-3 py-1 bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-900 text-[10px] font-black uppercase tracking-normal mb-3 rounded-md shadow-sm">Daily Bulletin</span>
                            <h3 class="text-2xl md:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white leading-tight tracking-normal">Today's Islamic Bulletin</h3>
                        </div>
                        <div class="flex flex-col items-center md:items-end text-[11px] md:text-xs font-bold text-slate-500 dark:text-slate-400 gap-2">
                            <span class="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 px-3 py-1.5 rounded-lg mb-1"><i class="ph-fill ph-map-pin text-emerald-500"></i> ${loc}</span>
                            <div class="flex flex-wrap items-center gap-2 md:gap-3 justify-center md:justify-end">
                                <span class="flex items-center gap-1.5"><i class="ph-fill ph-calendar-blank"></i> <span class="tracking-normal">${dateStr}</span></span>
                                <span class="opacity-50 hidden sm:inline">|</span>
                                <span class="flex items-center gap-1.5"><i class="ph-fill ph-moon-stars"></i> <span class="tracking-normal">${hijriFinal}</span></span>
                                <span class="opacity-50 hidden sm:inline">|</span>
                                <span class="flex items-center gap-1.5"><i class="ph-fill ph-leaf"></i> <span class="tracking-normal">${banglaFinal}</span></span>
                            </div>
                        </div>
                    </div>

                    <!-- Newspaper Body Layout -->
                    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
                        
                        <!-- Main Story Column -->
                        <div class="lg:col-span-7 xl:col-span-8 flex flex-col gap-6">
                            <p class="text-sm md:text-base font-medium text-slate-700 dark:text-slate-300 leading-relaxed text-justify tracking-normal">
                                <span class="text-4xl md:text-5xl font-black text-emerald-600 dark:text-emerald-400 float-left mr-2 leading-none mt-1">A</span>ssalamu Alaikum. Welcome to today's Islamic summary for your area. Today is <strong>${dateStr}</strong>, which corresponds to <strong>${hijriFinal}</strong> in the Islamic calendar and <strong>${banglaFinal}</strong> in the Bengali calendar. Here are your religious schedules for the day.
                            </p>
                            
                            <!-- Highlighted Info Cards -->
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div class="bg-white dark:bg-[#0f172a] p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm relative overflow-hidden group">
                                    <div class="absolute -right-4 -bottom-4 opacity-[0.03] dark:opacity-5 group-hover:scale-110 transition-transform"><i class="ph-fill ph-sun-horizon text-7xl"></i></div>
                                    <div class="flex items-center gap-3 mb-2">
                                        <div class="w-8 h-8 bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center"><i class="ph-bold ph-sun-horizon"></i></div>
                                        <h4 class="font-bold text-slate-800 dark:text-slate-200 text-sm tracking-normal">Sehri Ends At</h4>
                                    </div>
                                    <p class="text-2xl font-black text-emerald-600 dark:text-emerald-400 pl-11 tracking-normal">${sehri}</p>
                                </div>
                                
                                <div class="bg-white dark:bg-[#0f172a] p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm relative overflow-hidden group">
                                    <div class="absolute -right-4 -bottom-4 opacity-[0.03] dark:opacity-5 group-hover:scale-110 transition-transform"><i class="ph-fill ph-moon-stars text-7xl"></i></div>
                                    <div class="flex items-center gap-3 mb-2">
                                        <div class="w-8 h-8 bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center"><i class="ph-bold ph-moon-stars"></i></div>
                                        <h4 class="font-bold text-slate-800 dark:text-slate-200 text-sm tracking-normal">Iftar Time</h4>
                                    </div>
                                    <p class="text-2xl font-black text-emerald-600 dark:text-emerald-400 pl-11 tracking-normal">${iftar}</p>
                                </div>
                            </div>
                            
                            <div class="bg-gradient-to-r from-emerald-500/10 to-transparent dark:from-emerald-500/20 dark:to-transparent p-5 border-l-4 border-emerald-500 rounded-r-2xl flex items-start gap-4 mt-2">
                                <div class="mt-1"><i class="ph-fill ph-bell-ringing text-2xl text-emerald-500 animate-pulse"></i></div>
                                <div>
                                    <p class="text-sm md:text-base font-bold text-slate-800 dark:text-white mb-1 tracking-normal">Next Prayer Preparation</p>
                                    <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed tracking-normal">Please prepare for your next prayer, <strong class="text-emerald-600 dark:text-emerald-400">${nextP}</strong>, which will commence at <strong class="bg-white dark:bg-slate-800 px-2 py-0.5 rounded text-emerald-600 dark:text-emerald-400 shadow-sm">${nextPTime}</strong>. Try to establish your prayer on time.</p>
                                </div>
                            </div>
                        </div>

                        <!-- Sidebar Schedule Column -->
                        <div class="lg:col-span-5 xl:col-span-4 mt-6 lg:mt-0">
                            <div class="bg-slate-50 dark:bg-[#0f172a]/50 rounded-[1.5rem] p-6 border border-slate-200 dark:border-slate-700 h-full shadow-inner relative overflow-hidden">
                                <div class="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-bl-full pointer-events-none"></div>
                                <h4 class="text-xs font-black uppercase tracking-normal text-slate-500 mb-6 text-center border-b border-slate-200 dark:border-slate-700/80 pb-4 flex items-center justify-center gap-2">
                                    <i class="ph-fill ph-clock-countdown text-emerald-500 text-lg"></i> Prayer Schedule
                                </h4>
                                <ul class="space-y-4 tracking-normal">
                                    <li class="flex justify-between items-center text-sm md:text-base"><span class="text-slate-600 dark:text-slate-300 font-bold flex items-center gap-2.5"><i class="ph-fill ph-cloud-sun text-slate-400 dark:text-slate-500 text-lg"></i> Fajr</span><span class="font-black text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg">${formatTimeDisplay(state.timings.Fajr)}</span></li>
                                    
                                    <li class="flex justify-between items-center text-sm md:text-base border-t border-slate-200 dark:border-slate-700/50 pt-4"><span class="text-slate-600 dark:text-slate-300 font-bold flex items-center gap-2.5"><i class="ph-fill ph-sun text-slate-400 dark:text-slate-500 text-lg"></i> Dhuhr</span><span class="font-black text-slate-800 dark:text-slate-200">${formatTimeDisplay(state.timings.Dhuhr)}</span></li>
                                    
                                    <li class="flex justify-between items-center text-sm md:text-base border-t border-slate-200 dark:border-slate-700/50 pt-4"><span class="text-slate-600 dark:text-slate-300 font-bold flex items-center gap-2.5"><i class="ph-fill ph-cloud-sun text-slate-400 dark:text-slate-500 text-lg"></i> Asr</span><span class="font-black text-slate-800 dark:text-slate-200">${formatTimeDisplay(state.timings.Asr)}</span></li>
                                    
                                    <li class="flex justify-between items-center text-sm md:text-base border-t border-slate-200 dark:border-slate-700/50 pt-4"><span class="text-slate-600 dark:text-slate-300 font-bold flex items-center gap-2.5"><i class="ph-fill ph-moon-stars text-slate-400 dark:text-slate-500 text-lg"></i> Maghrib</span><span class="font-black text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg">${formatTimeDisplay(state.timings.Maghrib)}</span></li>
                                    
                                    <li class="flex justify-between items-center text-sm md:text-base border-t border-slate-200 dark:border-slate-700/50 pt-4"><span class="text-slate-600 dark:text-slate-300 font-bold flex items-center gap-2.5"><i class="ph-fill ph-moon text-slate-400 dark:text-slate-500 text-lg"></i> Isha</span><span class="font-black text-slate-800 dark:text-slate-200">${formatTimeDisplay(state.timings.Isha)}</span></li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <!-- Beautiful Daily Message Bottom -->
                    <div class="mt-8 md:mt-10 bg-gradient-to-r from-emerald-500/10 via-teal-500/5 to-transparent dark:from-emerald-500/20 dark:via-teal-500/10 border border-emerald-200 dark:border-emerald-800/50 rounded-[1.5rem] p-5 md:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 md:gap-5 relative overflow-hidden group">
                        <div class="absolute -right-6 -bottom-6 opacity-5 group-hover:scale-110 transition-transform duration-700 pointer-events-none">
                            <i class="ph-fill ph-flower-lotus text-[8rem]"></i>
                        </div>
                        <div class="w-12 h-12 md:w-14 md:h-14 bg-emerald-500 text-white rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-emerald-500/30 relative z-10">
                            <i class="ph-fill ph-hands-praying text-2xl md:text-3xl"></i>
                        </div>
                        <div class="relative z-10">
                            <h5 class="text-[10px] md:text-xs font-black text-emerald-600 dark:text-emerald-500 mb-1.5 uppercase tracking-normal">Message of the Day</h5>
                            <p class="text-sm md:text-base font-bold text-slate-700 dark:text-slate-200 leading-relaxed italic tracking-normal">"A believer values their time. May Allah bless our day, accept our sincere prayers, and grant us peace. Ameen."</p>
                        </div>
                    </div>
                `;
            }

            container.innerHTML = html;
            container.setAttribute('data-raw', plainText);
            const sumTimeEl = document.getElementById('summary-time');
            if(sumTimeEl) sumTimeEl.innerText = timeStr;
        }

        function copySummary() {
            const container = document.getElementById('summary-content');
            if (!container||!container.dataset.raw)return;
            const text = container.getAttribute('data-raw');
            navigator.clipboard.writeText(text).then(() => {
                showToast(state.lang === 'bn' ? "কপি করা হয়েছে" : "Copied to clipboard");
                const btnText = document.getElementById('copy-btn-text');
                if(btnText) {
                    const original = btnText.innerText;
                    btnText.innerText = state.lang === 'bn' ? 'কপি হয়েছে' : 'Copied';
                    setTimeout(() => { btnText.innerText = original; }, 2000);
                }
            }).catch(()=>showToast(tr('কপি হয়নি','Could not copy')));
        }

        function countTasbih() {
            state.tasbih++;
            updateTasbihUI();
            localStorage.setItem('tasbih_count', state.tasbih);
            
            const circum = 283;
            const progress = (state.tasbih % 33) / 33;
            const offset = circum - (progress * circum);
            const circle = document.getElementById('tasbih-circle');
            if(circle) circle.style.strokeDashoffset = offset;
            
            if(navigator.vibrate) navigator.vibrate(40);
        }

        function resetTasbih() { 
            state.tasbih = 0; 
            updateTasbihUI(); 
            const circle = document.getElementById('tasbih-circle');
            if(circle) circle.style.strokeDashoffset = 283;
            localStorage.setItem('tasbih_count', 0);
        }

        function updateTasbihUI() {
            const el = document.getElementById('tasbih-count');if(el)byId('tasbih-circle').style.strokeDashoffset=283*(1-state.tasbih%33/33);
            if(el) el.innerText = state.lang === 'bn' ? toBn(state.tasbih) : state.tasbih;
        }

        async function loadDailyAyah() {
            try {
                const id = Math.floor(Date.now() / 86400000) % 6236 + 1;
                const res = await fetch(`https://api.alquran.cloud/v1/ayah/${id}/editions/quran-simple,bn.bengali,en.asad`);
                const data = await res.json();
                const arEl = document.getElementById('ayah-ar');
                const bnEl = document.getElementById('ayah-bn');
                const refEl = document.getElementById('ayah-ref');
                
                if(arEl) arEl.innerText = data.data[0].text;
                if(bnEl) bnEl.innerText = state.lang === 'bn' ? data.data[1].text : data.data[2].text;
                const ref = `${data.data[0].surah.englishName} - ${state.lang==='bn'?'আয়াত':'Ayah'} ${data.data[0].numberInSurah}`;
                if(refEl) refEl.innerText = state.lang === 'bn' ? toBn(ref) : ref;
            } catch(e) {
             byId('ayah-ar').textContent=''
             byId('ayah-bn').textContent=tr('আয়াত লোড হয়নি','Could not load verse')
             byId('ayah-ref').innerHTML='<button onclick="loadDailyAyah()">↻ '+tr('আবার চেষ্টা করুন','Retry')+'</button>'
            }
        }

        async function loadHadith() {
            const arEl = document.getElementById('hadith-ar');
            const txtEl = document.getElementById('hadith-txt');
            const refEl = document.getElementById('hadith-ref');
            
            if(!arEl || !txtEl || !refEl) return;
 const another=byId('another');if(another.disabled)return;another.disabled=true;

            arEl.innerText = '...';
            txtEl.innerText = state.lang === 'bn' ? 'হাদিস লোড করা হচ্ছে...' : 'Loading Hadith...';
            refEl.innerText = '--';

            let success = false;
            let retries = 3;

            while(!success && retries > 0) {
                try {
                    const book = state.lang === 'bn' ? 'ben-bukhari' : 'eng-bukhari';
                    const randomHadithNum = Math.floor(Math.random() * 7000) + 1;
                    
                    const res = await fetch(`https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/${book}/${randomHadithNum}.min.json`,{signal:AbortSignal.timeout(11000)});
                    if (!res.ok) throw new Error("API Error");
                    const data = await res.json();
                    
                    if(!data?.hadiths?.length)throw Error("Missing hadith");
                    {
                        const selected = data.hadiths[0];
                        
                        try {
                            const arRes = await fetch(`https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/ara-bukhari/${randomHadithNum}.min.json`,{signal:AbortSignal.timeout(11000)});
                            if(arRes.ok) {
                                const arData = await arRes.json();
                                arEl.innerText = arData.hadiths[0].text;
                            } else {
                                arEl.innerText = "";
                            }
                        } catch(e) {
                            arEl.innerText = "";
                        }

                        const cleanText = selected.text.replace(/<\/?[^>]+(>|$)/g, "");
                        txtEl.innerText = cleanText;
                        refEl.innerText = `${data.metadata.name} - Hadith ${state.lang === 'bn' ? toBn(selected.hadithnumber) : selected.hadithnumber}`;
                        success = true;
                    }
                } catch(e) {
                    retries--;
                    if(retries === 0) {
                        arEl.innerText = "⚠️";
                        txtEl.innerText = state.lang === 'bn' ? 'হাদিস লোড করতে ব্যর্থ হয়েছে। ইন্টারনেট সংযোগ চেক করুন।' : 'Failed to load Hadith. Check connection.';
                        refEl.innerText = 'Error';
                    }
                }
            }
           another.disabled=false
        }

        function toggleTheme() {
            state.theme = state.theme === 'dark' ? 'light' : 'dark';
            localStorage.setItem('app_theme', state.theme);
            applyTheme(true);
        }

        function applyTheme(animate) {
            const html = document.documentElement;
            const toggle=document.querySelector('[aria-label="Theme"]')
 toggle.setAttribute('aria-pressed',state.theme==='dark')
 toggle.querySelector('i').className=state.theme==='dark'?'ph ph-sun':'ph ph-moon-stars'
 const iconHome = document.getElementById('theme-icon-home');
            const iconHomeGrid = document.getElementById('theme-icon-home-grid');
            const iconMenu = document.getElementById('theme-icon-menu');
            
            if (state.theme === 'dark') {
                html.classList.add('dark');
                if(iconHome) { iconHome.classList.remove('ph-moon'); iconHome.classList.add('ph-sun'); }
                if(iconHomeGrid) { iconHomeGrid.classList.remove('ph-moon'); iconHomeGrid.classList.add('ph-sun'); }
                if(iconMenu) { iconMenu.classList.remove('ph-moon'); iconMenu.classList.add('ph-sun'); }
            } else {
                html.classList.remove('dark');
                if(iconHome) { iconHome.classList.remove('ph-sun'); iconHome.classList.add('ph-moon'); }
                if(iconHomeGrid) { iconHomeGrid.classList.remove('ph-sun'); iconHomeGrid.classList.add('ph-moon'); }
                if(iconMenu) { iconMenu.classList.remove('ph-sun'); iconMenu.classList.add('ph-moon'); }
            }
        }

        async function forceRefresh(btn) {
            const icon = btn ? btn.querySelector('i') : null;
            if(icon) icon.classList.add('animate-spin');
            await updateAll();
            setTimeout(() => { if(icon) icon.classList.remove('animate-spin'); showToast(state.lang === 'bn' ? "তথ্য রিফ্রেশ করা হয়েছে" : "Data refreshed"); }, 500);
        }

        async function detectLocation() {
            if (navigator.geolocation) {
                showToast(state.lang === 'bn' ? "অবস্থান খোঁজা হচ্ছে..." : "Detecting Location...");
                
                navigator.geolocation.getCurrentPosition(async pos => {
                    state.lat = pos.coords.latitude;
                    state.lng = pos.coords.longitude;
                    
                    try {
                        const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${state.lat}&lon=${state.lng}&format=json&accept-language=${state.lang}`);
                        const data = await res.json();
                        state.location = data.address.city || data.address.state_district || data.address.town || data.address.country || (state.lang === 'bn' ? "আমার অবস্থান" : "My Location");
                    } catch(err) {
                        state.location = state.lang === 'bn' ? "আমার অবস্থান" : "My Location";
                    }

                    await updateAll();byId("prefs").close();
                    showToast(state.lang === 'bn' ? "অবস্থান আপডেট করা হয়েছে" : "Location Updated");
                }, () => {
                    showToast(state.lang === 'bn' ? "লোকেশন অ্যাক্সেস দেওয়া হয়নি।" : "Location access denied.");
                });
            } else {
                showToast(state.lang === 'bn' ? "আপনার ব্রাউজার লোকেশন সাপোর্ট করে না।" : "Geolocation is not supported by this browser.");
            }
        }

        function handleDateChange(v) { 
            state.selectedDate = v; 
            
            const dh = document.getElementById('date-picker-header');
            if(dh) dh.value = v;
            const dpTop = document.getElementById('date-picker-home-top');
            if(dpTop) dpTop.value = v;
            const dpGrid = document.getElementById('date-picker-home-grid');
            if(dpGrid) dpGrid.value = v;
            const dm = document.getElementById('date-picker-menu');
            if(dm) dm.value = v;
            
            updateAll(); 
            showToast(state.lang === 'bn' ? "তারিখ পরিবর্তন করা হয়েছে" : "Date Updated");
        }

        let toastTask;function showToast(msg) {
 clearTimeout(toastTask);
            const t = document.getElementById('toast');(document.querySelector('dialog[open]')||document.body).append(t);
            if(!t) return;
            t.querySelector('span').innerText = msg;
            t.style.opacity = '1';
            t.style.transform = 'translate(-50%, 0)'; 
            toastTask=setTimeout(() => { 
                t.style.opacity = '0'; 
                t.style.transform = 'translate(-50%, 10px)'; 
            }, 3000);
        }

        document.addEventListener('DOMContentLoaded',init);
const byId=id=>document.getElementById(id)
const tr=(bn,en)=>state.lang==='bn'?bn:en
const page=document.body.dataset.page
function escapePlace(){
 const el=document.createElement('span')
 el.textContent=state.location
 return el.innerHTML
}
function openBox(id){
 document.querySelector('dialog[open]')?.close()
 byId(id).showModal();byId(id).scrollTop=0
}
function toggleLang(){
 localStorage.app_lang=tr('en','bn')
 location.reload()
}
function filterNames(q){
 const grid=byId('names-grid')
 const normalize=v=>v.normalize('NFD').replace(/[\u064b-\u065f\u0670\s’-]/g,'').toLowerCase()
 const needle=normalize(q)
 let found=0
 for(const card of grid.children){
  card.hidden=!normalize(card.textContent).includes(needle)
  if(!card.hidden)found++
 }
 byId('noNames').hidden=!!found||!state.namesLoaded
}
function drawSchedule(next){
 const schedule=byId('schedule')
 if(!schedule)return
 schedule.replaceChildren()
 for(const key of ['Fajr','Sunrise','Dhuhr','Asr','Maghrib','Isha']){
  const a=document.createElement('a')
  a.href='prayer.html'
  if(state.selectedDate===today()&&!next?.tomorrow&&key===next?.name)a.className='upcoming'
  const time=document.createElement('b')
  time.textContent=formatTimeDisplay(state.timings[key])
  a.append(dict[state.lang][key.toLowerCase()],time)
  schedule.append(a)
 }
}
function resumeReading(){
 const a=byId('resume'),key=localStorage.getItem('bd.last')
 if(a&&/^\d+:\d+$/.test(key)){
  a.href='quran.html?surah='+key.replace(':','&verse=')
  a.textContent=tr('শেষ পাঠ · ','Resume · ')+key
 }
}
window.addEventListener('pageshow',e=>{
 if(e.persisted){location.reload();return}
 resumeReading()
})
function init(){
 document.documentElement.lang=state.lang
 if(state.lang==='en'){
  for(const span of document.querySelectorAll('[data-en]'))span.textContent=span.dataset.en
  byId('locale').textContent='বাং'
 }
 if(sessionStorage['bd.place'])[state.lat,state.lng,state.location]=JSON.parse(sessionStorage['bd.place'])
 state.selectedDate=sessionStorage["bd.day"]===state.selectedDate&&sessionStorage["bd.date"]||state.selectedDate
 byId('date-picker-menu').value=state.selectedDate
 for(const box of document.querySelectorAll('dialog')){
  box.addEventListener('click',e=>{
   const b=box.getBoundingClientRect()
   if(e.target===box&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))box.close()
  })
 }
 applyTheme(false)
 updateUITexts()
 updateAll()
 if(page==='quran'){loadQuran();loadDailyAyah()}
 if(page==='names')loadAsmaulHusna()
 if(page==='hadith')loadHadith()
 if(page==='tools')updateTasbihUI()
 masterTimeLoop()
}
function dailyPanel(){
 if(!byId("daily"))return
 const rad=Math.PI/180,lat=state.lat*rad,d=(39.8262-state.lng)*rad
 const bearing=(Math.atan2(Math.sin(d),Math.cos(lat)*Math.tan(21.4225*rad)-Math.sin(lat)*Math.cos(d))/rad+360)%360
 byId('dailyTitle').textContent=tr('কিবলা ','Qibla ')+bearing.toFixed(1)+tr('° উত্তর থেকে ঘড়ির দিকে','° clockwise from true north')
 const daily=byId('daily')
 daily.replaceChildren()
 const key='bd.day.'+today()
 let mask=Number(localStorage.getItem(key))
 tr(['ফজর','যোহর','আসর','মাগরিব','ইশা'],['Fajr','Dhuhr','Asr','Maghrib','Isha']).forEach((name,i)=>{
  const btn=document.createElement('button')
  const paint=()=>{byId('total').textContent=mask.toString(2).split('1').length-1+' / 5';btn.textContent=name;btn.setAttribute('aria-pressed',!!(mask&(1<<i)))}
  btn.onclick=()=>{mask^=1<<i;localStorage.setItem(key,mask);paint()}
  paint();daily.append(btn)
 })
}
for(const id of ['method','school']){
 const el=byId(id)
 el.value=localStorage.getItem('bd.'+id)||el.value
 el.onchange=()=>{localStorage.setItem('bd.'+id,el.value);updateAll()}
}
dailyPanel()
