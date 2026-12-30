<div align="center">

![BD Islam Time • Quran, Salah and Dhikr](dawn.svg)

**بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ**

বাংলায় কুরআন পড়ুন, তিলাওয়াত শুনুন আর প্রতিদিনের সালাতের হিসাব রাখুন।

[**Open website**](https://ihshamim.github.io/BD-Islam-Time/) ・ [**কুরআন**](https://ihshamim.github.io/BD-Islam-Time/#quran) ・ [**নামাজ**](https://ihshamim.github.io/BD-Islam-Time/#namaz) ・ [**তাসবিহ**](https://ihshamim.github.io/BD-Islam-Time/#tools)

</div>

## ✦ Read at your pace

Search 114 surahs by name or number. Try **১৮**, **Kahf** or **الكهف**. Open a chapter and choose a verse from the top bar.

| In the reader | What you can do |
| --- | --- |
| Translation | Read Arabic alone or pair it with Bengali, English or both |
| Listening | Start at any verse, switch reciters, adjust speed or repeat one verse |
| Study | Search within a chapter, resize Arabic text and copy a verse with its reference |
| Return | Save multiple verses or resume from the last visible passage |

## ☾ Daily practice

Expand the panel under the homepage banner to mark today's prayers, see the Qibla bearing and choose a calculation method and Asr convention. Check the selected location and device time zone. Compare calculated times and lunar dates with your local mosque.

Explore fasting times, the Hijri calendar, hadith, the names of Allah and the tasbih counter through the navigation menu.

## Sources and privacy

- [AlQuran Cloud](https://alquran.cloud/) provides Arabic text and translations. Recitation streams from Islamic Network.
- [AlAdhan](https://aladhan.com/) receives coordinates for prayer calculations. The default location is Dhaka. GPS is optional.
- Bookmarks, reading position, prayer checks and preferences stay in browser storage. Clearing site data removes them. Online content, fonts and styles require a connection.

## Development

Run `python3 -m http.server 8080` from the repository and open [localhost](http://localhost:8080/). GitHub Pages serves the root of `main` directly.

| File | Responsibility |
| --- | --- |
| `index.html` | Dashboard, navigation, clock and API integrations |
| `reader.js` | Quran library, audio, local progress and daily panel |
| `reader.css` | Reader layout, themes and reduced motion |
| `dawn.svg` | Animated crescent and mosque banner |

<div align="center">

✦ &nbsp; Designed and developed by [IH Shamim](https://github.com/ihshamim) &nbsp; ✦

</div>
