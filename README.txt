KARTIK TOUR & TRAVELS — WEBSITE (Multi-Page Version 2)
========================================================
Taiyar kiya gaya: ZVYII (www.zvyii.com)


ISME KYA HAI (FILES)
---------------------
index.html          -> Home page
fleet.html           -> Saari 40 gadiyon ki list (search + category filter ke saath)
fleet/               -> Har gadi ka apna alag page (40 HTML files is folder me)
services.html         -> Services wali page
tours.html            -> Tours & destinations wali page
about.html            -> About us page
reviews.html          -> Google reviews wali page
contact.html          -> Contact + booking form + Google Map
style.css             -> Pura design (colors, layout) isi ek file me hai
app.js                -> Pura kaam karne wala JavaScript isi ek file me hai
images/               -> (Aap khud banayenge) — apni gadiyon ki real photo yahan daalein

Total 47 HTML pages hain (home + fleet listing + 40 gadi pages + 5 other pages).


VERCEL PAR DEPLOY KAISE KAREIN
--------------------------------
Aapki website pehle se yahan live hai: kartik-tour-and-travels.vercel.app

1. Vercel.com par login karein (jis account se purani site bani thi).
2. Us project ko kholein.
3. Saari files (ye poora folder / zip) upload karein — purani files replace ho jayengi.
4. Deploy button dabayein. 1-2 minute me naya design live ho jayega.

Agar aap khud se familiar nahi hain, to apne developer/ZVYII team ko yeh ZIP bhej dein,
wo deploy kar denge.


GADI/VEHICLE PHOTOS — AB SITE ME PEHLE SE LAGE HUE HAIN
-----------------------------------------------------------
Is update me sabhi 40 gadiyon aur 8 destinations par REAL photo already laga di gayi hai
(verified, license-safe photos — Wikipedia/Wikimedia Commons se, sahi gadi/jagah match
karke chuni gayi hain). Koi setup nahi karna — site kholte hi photo dikhegi.

Vehicle ke detail page par ab ek choti PHOTO GALLERY bhi hai — jahan ek se zyada angle
available tha (jaise Toyota Innova Crysta: front / side / rear), wahan niche chhote
thumbnail hain jin par click karke upar wali badi photo badal jati hai.

Agar aap apni ASLI gadi ki photo (jo aapne khud khinchi ho) lagana chahte hain — jo ki
sabse achha rahega, kyunki wo customer ko exact wahi gadi dikhayegi:
1. Apne computer me ek "images" folder banayein (website ki main folder ke andar,
   index.html ke sath wale level par), aur destination photos ke liye "images/places".
2. Us gadi ke EXACT ID naam se .jpg file daalein — jaise maruti-dzire.jpg,
   toyota-innova-crysta.jpg, tempo-traveller-17.jpg, volvo-coach-49.jpg, waghera
   (ID har gadi ke page URL me hi dikhta hai, jaise fleet/maruti-dzire.html).
3. Us file ko apne developer se bola kar current <img src="..."> line me us gadi ke
   HTML page (fleet/<gadi>.html) aur fleet.html/index.html ke related card me update
   karwa dein — ek simple Find & Replace hai.

Agar aap abhi ke liye yehi (Wikipedia wali) real photos rakhna chahte hain, kuch karne
ki zaroorat nahi — woh already kaam kar rahi hain.


PHONE NUMBER / WHATSAPP BADALNA HO TO
----------------------------------------
Sabhi jagah phone number "9521709448" use hua hai. Isko badalne ke liye:
- Kisi bhi text editor (Notepad, VS Code) me saari .html files + app.js me
  "9521709448" dhoondho (Find & Replace / Ctrl+H) aur naya number daal do.
- Har file me alag-alag karna padega kyunki yeh static HTML files hain.


NAYI GADI ADD KARNI HO / REVIEW CHANGE KARNA HO / MAP UPDATE KARNA HO
------------------------------------------------------------------------
Agar aap khud chhota sa text change karna chahte hain (jaise price, address, seats),
to seedha related .html file khol kar text edit kar sakte hain — design wahi rahega.
Bade change (nayi gadi add karna, pura fleet restructure karna) ke liye apne
developer/ZVYII team se help le lein.


KUCH AUR BAATEIN
------------------
- Fleet page (fleet.html) par upar search box + category chips hain — customer
  kisi bhi category (Hatchback, Sedan, SUV & MUV, Tempo Traveller, Mini Bus,
  Luxury Coach) par click karke sirf usi type ki gadiyan dekh sakta hai.
- Har gadi ka apna page hai (fleet/<gadi-ka-naam>.html) jisme specs, features,
  "best for" aur similar gadiyan dikhti hain — exactly jaisa aapne pehle wale
  zip me dekha tha, usse behtar.
- Google review, address aur map — wahi asli data use kiya gaya hai jo aapne diya tha.
- Mobile par app jaisa bottom navigation bar aur floating Call/WhatsApp button hai.
- WhatsApp ka icon ab har jagah green "logo" badge jaisa dikhta hai (header, footer,
  floating button) — pehchanne me easy, real WhatsApp jaisa.
- Company logo abhi "KT" monogram hai — aap apna asli logo bhejenge to usse laga denge
  (koi aur change nahi karna padega).

Koi bhi dikkat ho to ZVYII team se contact karein — www.zvyii.com
