# MeetPro

ئۇيغۇرچە، قاراڭغۇ لايىھەلىك، كۆپ كىشىلىك تور يىغىن سۇپىسىنىڭ دەسلەپكى كودى.

## نۆۋەتتە بار ئىقتىدارلار
- يىغىن ئېچىش ۋە كود ئارقىلىق قاتنىشىش
- LiveKit ئارقىلىق WebRTC سىن/ئاۋاز ئالاقىسى
- قاتناشقۇچىلار كۆرۈنۈشى
- مىكروفون/كامېرا كونتروللىرى (LiveKit UI)
- ئېكران ھەمبەھىرلەش (LiveKit UI)
- يىغىن ئىچىدىكى چات (LiveKit UI)
- يىغىن ئۇلانمىسىنى كۆچۈرۈش

## 1. لازىملىق مۇھىت
- Node.js 20 ياكى ئۇنىڭدىن يېڭىسى
- LiveKit Cloud ھېساباتى ۋە بىر project

LiveKit Cloud دا project قۇرۇپ، `wss://...livekit.cloud` URL، API key ۋە API secret نى ئېلىڭ.

## 2. ئىجرا قىلىش
```bash
npm install
cp .env.example .env.local
```
`.env.local` ئىچىگە LiveKit ئۇچۇرلىرىنى تولدۇرۇڭ، ئاندىن:
```bash
npm run dev
```
تور كۆرگۈچتە `http://localhost:3000` نى ئېچىڭ.

## 3. Cloud غا چىقىرىش
1. بۇ ھۆججەتلەرنى GitHub repository غا يوللاڭ.
2. Vercel دا repository نى ئىمپورت قىلىڭ.
3. Vercel Project Settings → Environment Variables غا `LIVEKIT_URL`, `LIVEKIT_API_KEY`, `LIVEKIT_API_SECRET` نى قوشۇڭ.
4. Deploy قىلىڭ.

## مۇھىم: ئىشلەپچىقىرىشتىن بۇرۇن
بۇ MVP/دەسلەپكى نۇسخا. ئاممىۋى ئىشلىتىشكە چىقىرىشتىن بۇرۇن:
- ھېسابات كىرىش ۋە كىملىك دەلىللەش قوشۇڭ.
- يىغىنغا كىرىش ھوقۇقى، تەكلىپ كودى ۋە باشقۇرغۇچى رولىنى server تەرەپتە دەلىللەڭ.
- rate limit، abuse prevention، logging ۋە privacy policy قوشۇڭ.
- room نامىنى بىلىشلا يېتەرلىك بولىدىغان ئوچۇق كىرىشنى چەكلەڭ.
- LiveKit نىڭ ئىشلىتىش ھەققى ۋە رايون تاللىشىنى تەكشۈرۈڭ.

API secret ھەرگىز `NEXT_PUBLIC_` بىلەن باشلانغان ئۆزگەرگۈچىگە قويۇلماسۇن ياكى frontend غا چىقىرىلمىسۇن.
