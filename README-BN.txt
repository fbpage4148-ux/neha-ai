NEHA — প্রাথমিক Android-friendly Web App Prototype

এই ZIP-এ যা আছে:
- Home, Chat, Vision, Voice ও Memory স্ক্রিন
- মোবাইল-ফ্রেন্ডলি Dark Futuristic UI
- Vision স্ক্রিনে ফোনের rear camera preview (HTTPS/localhost প্রয়োজন)
- Camera permission browser থেকে চাইবে; Stop চাপলে ক্যামেরা বন্ধ হবে
- Chat ও Voice আপাতত demo; আসল AI/API এখনো সংযুক্ত নয়
- Memory toggle আপাতত UI demo; কোনো ব্যক্তিগত তথ্য সংরক্ষণ করে না

ফোনে পরীক্ষা:
1. ZIP extract করো।
2. ফাইলগুলো কোনো HTTPS static hosting-এ publish করো (যেমন নিজের hosting)।
3. Android Chrome-এ সেই HTTPS link খোলো।
4. Chrome menu থেকে "Add to Home screen" / "Install app" বেছে নাও।
5. Vision-এ গিয়ে Start Camera চাপো এবং permission দাও।

গুরুত্বপূর্ণ:
- শুধু file:// থেকে খুললে camera কাজ নাও করতে পারে; HTTPS বা localhost দরকার।
- এটি এখনো native APK নয়।
- Live AI scene understanding, person identification, cloud sync, login/security এবং real voice conversation এখনো তৈরি হয়নি।
- ক্যামেরা কেবল ব্যবহারকারীর স্পষ্ট Start action-এর পর চালু হয়।
