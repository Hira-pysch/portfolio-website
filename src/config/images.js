/**
 * ═══════════════════════════════════════════════════════════════
 *  YOUR PHOTOS — add image files to the `public/images/` folder
 * ═══════════════════════════════════════════════════════════════
 *
 *  Required files (use .jpg, .png, or .webp):
 *
 *  profile-main.jpg      → Hero center (main portrait)
 *  profile-back-1.jpg    → Hero left rotated background
 *  profile-back-2.jpg    → Hero right rotated background
 *  about.jpg             → About Me section (captain card)
 *  project-badminton.jpg → Badminton app screenshot/mockup
 *  project-portfolio.jpg → Portfolio screenshot/mockup
 *
 *  Until you add your files, placeholders from Unsplash are used.
 */

const PLACEHOLDER = {
  heroMain:
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600',
  heroBack1:
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
  heroBack2:
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
  about:
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=700',
  projectBadminton:
    'https://images.unsplash.com/photo-1626224583764-f87db7ef1f63?w=800',
  projectPortfolio:
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
}

/** Switch to `/images/your-file.jpg` when your photos are in public/images/ */
export const IMAGES = {
  heroMain: '/images/profile-main.jpg',
  heroBack1: '/images/profile-back-1.jpg',
  heroBack2: '/images/profile-back-2.jpg',
  about: '/images/about.jpg',
  projectBadminton: '/images/project-badminton.jpg',
  projectPortfolio: '/images/project-portfolio.jpg',
}

// When ready, uncomment and use your local files:
// export const IMAGES = {
//   heroMain: '/images/profile-main.jpg',
//   heroBack1: '/images/profile-back-1.jpg',
//   heroBack2: '/images/profile-back-2.jpg',
//   about: '/images/about.jpg',
//   projectBadminton: '/images/project-badminton.jpg',
//   projectPortfolio: '/images/project-portfolio.jpg',
// }
