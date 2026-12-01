VINS WEBSITE - HOW TO USE
=========================

FILES
  index.html   the website (open it in a browser to preview)
  assets/      all pictures

PHOTOS
The pictures currently in the assets folder were cut from the VINS flyer. They are small, so replace them with sharper
original photos when you have them: save your photo with the SAME file name and it replaces the old one.
If a file is deleted, that picture is hidden automatically.

  logo.png          company logo, square, transparent background (about 256x256)
  hero.jpg          wide banner at the top of the home page (wide photo, about 1600x400)
  van.jpg, prado.jpg, sedan.jpg   fleet gallery (1200x900)
  airport.jpg, night-party.jpg, village.jpg, tours.jpg   photos on the four transport cards (800x400)
  transport.jpg     small photo beside the Transport service (800x600)
  construction.jpg, waste.jpg, golden-heart.jpg   small photos beside those services (800x600)
                    (these are plain blue icon tiles for now: replace with real project photos)
  og-image.jpg      picture shown when the link is shared on WhatsApp/Facebook (1200x630)

OPTIONAL EXTRA PHOTOS (add the file and it appears in the gallery automatically)
  team.jpg, gallery-1.jpg, gallery-2.jpg, gallery-3.jpg   (1200x900)

TIPS
  - Keep each photo under about 400 KB so the site loads fast (use squoosh.app to compress).
  - If a photo file is missing, that picture is hidden automatically.
  - Use your own photos, or free ones from Unsplash or Pexels. Images from Google Search are usually copyrighted.

SAMPLE CONTENT TO REPLACE (all in index.html, in the block that starts with "var SITE=")
Everything below currently holds SAMPLE text so you can see the finished design.
Use Find (Ctrl+F) and search "SAMPLE" to jump to each item.
  testimonials   3 sample comments -> use real customer comments, with permission
  rates          sample prices (UGX 00,000) -> your real prices, or delete the lines you do not want
  address, hours, mapEmbedUrl, mapLink   sample location -> your real details
                 (Google Maps: Share > Embed a map > copy the src="..." link; and Share > Copy link)
  company        director name, role, year started, registration number
  SOCIALS        the five YOUR-PAGE / YOUR-ACCOUNT links -> official account links
To hide a section completely, empty it: testimonials:[]  rates:[]  address:"" hours:"" mapEmbedUrl:""  company fields "".

Other files
  robots.txt, sitemap.xml and the JSON-LD block at the top of index.html contain "yourdomain.com":
  replace it with your real domain.
  404.html is shown automatically by Netlify when a page is not found.

GOING LIVE (Netlify)
  1. Go to app.netlify.com/drop
  2. Drag the whole vins-site folder onto the page.
  3. Add your domain under Domain settings.
  4. After you have your domain, change og-image to the full address, for example:
     <meta property="og:image" content="https://yourdomain/assets/og-image.jpg">
