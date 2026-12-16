// Switches and fixed files for developers. Not content: the words on the site are in content/.

export const config = {
  /** Show the enquiry form only once contact.php is on the host and delivery has been tested. */
  formEnabled: true,
  /** Show the email address on the site only once the mailbox is confirmed to receive mail. */
  emailConfirmed: true,
  /**
   * Photo slots without a photo show a dashed 'photo to come' frame while this is true, so you can
   * see where photos would go. Set it to false to hide every empty slot (filled slots still show).
   */
  showPhotoPlaceholders: true,
  /** Where the enquiry form posts: public/contact.php, which emails info@ on the host. */
  formEndpoint: '/contact.php',
  /**
   * Browser bar colour. White to match the phone background (--color-paper below 1024px in
   * styles/global.css). Desktop browsers ignore it.
   */
  themeColor: '#ffffff',
  /**
   * Logo files in public/, all made from the official logo the client sent on 4 Dec 2026 (the
   * source and the separated parts are kept outside the repo in brand/ayana-official). They stay in
   * public/ because browsers and search engines need them at fixed web addresses. Horizontal
   * lockups are 550 x 150 px.
   */
  logo: {
    /** Symbol and full-colour text, for light backgrounds. */
    onLight: 'images/brand/ayana-logo-horizontal.png',
    /** Symbol and white text, for the hero photo and the navy footer. */
    onDark: 'images/brand/ayana-logo-horizontal-reverse.png',
    /** Browser tab icons (symbol only). */
    icon: 'images/brand/ayana-icon-32.png',
    iconLarge: 'images/brand/ayana-icon-192.png',
    /** iPhone home-screen icon (symbol on white; iOS doesn't allow transparency). */
    appleTouchIcon: 'images/brand/ayana-apple-touch-icon.png',
    /** Link preview for WhatsApp, LinkedIn and X: 1200 x 630, full logo on white. */
    social: 'images/brand/ayana-logo-social.png',
  },
};
