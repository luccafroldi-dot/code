# Launch checklist

## Still needed from the shop
- [ ] Gmail address for the contact form: goes in `contact.php` (`$to`)
- [ ] groomer.io booking link(s): go in `js/site-config.js`
- [ ] Prices for services, day care and boarding, or keep "call for a quote"
- [ ] Read `boarding.html`, `services.html` and `about.html` and correct anything untrue.
      The draft text was not written by the shop: vaccine rules, walks, photo updates,
      medication, suites, "100% supervised", group play, day care requirements
- [ ] OK from the shop to use the photos (copied from the current site) and any newer ones
- [ ] Privacy policy and terms (the footer links go nowhere yet)
- [ ] Wesley Chapel address, phone and opening date, when known

## Put it on GoDaddy
1. In the shop's GoDaddy account, buy **Web Hosting (cPanel)**. It is separate from the
   Website Builder plan the current site uses.
2. Set it up on a temporary address first. Do not connect pupsncuts.com yet.
3. Open **File Manager** and go to `public_html`.
4. Upload only: the six `.html` files, `contact.php`, `css/`, `js/`, `images/`.
   Do not upload `.claude/`, `.git/`, `in-store/` or the `.md` files.
5. Test on a phone and a computer: every page, booking buttons, map, contact form.
   Send a real test message and check it reaches the Gmail (and is not in spam).
6. Finish or move any bookings already in the old GoDaddy calendar, and export the customer list.
7. Point pupsncuts.com at the new hosting and turn on its SSL certificate.
8. Repeat step 5 on pupsncuts.com. Cancel the old Website Builder plan only after that,
   and do not cancel the domain.

## In the shop
Print `in-store/review-card.pdf` (5 x 7 in, "Actual size"). Scan it before printing copies.
