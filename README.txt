ARA PRINTERS WEBSITE - STARTER PROJECT

FOLDER STRUCTURE
- public/index.html          Home page
- public/about-us.html       About Us page
- public/services.html       Products page
- public/contact-us.html     Enquiry form
- public/css/style.css       Responsive olive-green and gold design
- public/js/main.js          Mobile menu and enquiry form handler
- functions/index.js         Firebase HTTPS function to email enquiries using Resend
- firebase.json              Firebase Hosting + Functions configuration

IMPORTANT BEFORE PUBLISHING
1. Replace the placeholder business email text in public/contact-us.html.
2. Set the Firebase project ID in .firebaserc (copy .firebaserc.example and rename it).
3. Set up Resend and verify a sender domain before enabling email delivery.
4. Deploy the Firebase function, then paste its URL into ENQUIRY_API_URL in public/js/main.js.
5. Add your final Firebase Hosting domain and purchased custom domain to the CORS allowlist in functions/index.js.
6. Do not put API keys or email passwords in public JavaScript.

EMAIL FUNCTION SETUP (after creating Firebase project)
- Install Firebase CLI: npm install -g firebase-tools
- Login: firebase login
- From this project folder, select your project: firebase use --add
- Install function dependencies: cd functions && npm install && cd ..
- Set secrets:
  firebase functions:secrets:set RESEND_API_KEY
  firebase functions:secrets:set BUSINESS_EMAIL
  firebase functions:secrets:set VERIFIED_SENDER
  BUSINESS_EMAIL = the inbox where ARA PRINTERS should receive enquiries.
  VERIFIED_SENDER = a sender address on a domain verified in Resend, e.g. Website Enquiries <enquiries@yourverifieddomain.com>.
- Deploy function: firebase deploy --only functions
- Copy the deployed sendEnquiry URL into ENQUIRY_API_URL in public/js/main.js.
- Deploy site: firebase deploy --only hosting

NOTE
The site pages are ready to preview, but the enquiry form will not send email until the Firebase + Resend steps above are completed. Firebase Functions deployment may require enabling billing (Blaze plan); check current Firebase pricing before deployment. Domain purchase is separate from Firebase Hosting.

IMAGES
The demo uses remote Unsplash image URLs. Replace them with your own product photographs for the final business website.


CONTENT & IMAGE UPDATE (based on the existing ARA PRINTERS website)
- About copy: Chennai, Tamil Nadu; 21+ years; Mr. Ramesh and Managing Director Akshetha Muthurama Ramesh; “Reasonable price is our quality.”
- Product categories: Jute, Cotton, Fancy and Non-Woven bags.
- Services: custom manufacturing, screen/offset printing, bulk orders, eco-friendly bags, fancy gift bags and delivery.
- Business email: araprinterschennai@gmail.com
- Original image assets reused: https://ik.imagekit.io/akshetha26/ara/ak.png (brand background texture) and https://ik.imagekit.io/akshetha26/ara/jute2.png (jute bag).
- Remaining product visuals are neutral colour treatments until the original cotton/fancy/non-woven image URLs are identified.
- WhatsApp link copied from the original website: https://wa.me/733901620; please verify this number before launch.
