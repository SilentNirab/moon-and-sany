/* ==========================================================================
   Love in the City — Moon & Sany
   3D Scroll Animations + Multi-Depth Bokeh Snow + Romantic Winter Soundtrack
   ========================================================================== */

(function () {
  'use strict';

  // ------------------------------------------------------------------------
  // 1. Complete Dataset — All 20 Love Memories & 2 Love Films
  // ------------------------------------------------------------------------
  const MEMORIES = [
    {
      id: 1,
      photo: 'assets/media/photo-01.jpg',
      chapter: 'river',
      chapterLabel: 'By the River',
      title: 'Quiet River Glow',
      polaroidLabel: 'By the river with you',
      message: 'Standing beside you by the quiet river, everything else in the world gently fades away, Moon.',
    },
    {
      id: 2,
      photo: 'assets/media/photo-02.jpg',
      chapter: 'river',
      chapterLabel: 'By the River',
      title: 'Golden Hour Promise',
      polaroidLabel: 'Hands held at dusk',
      message: 'Holding your hand by the water at sunset is still my favorite promise I have ever kept.',
    },
    {
      id: 3,
      photo: 'assets/media/photo-03.jpg',
      chapter: 'river',
      chapterLabel: 'By the River',
      title: 'Eyes Only for You',
      polaroidLabel: 'My favorite view',
      message: 'No matter how beautiful the sky looks, my eyes always find you first, Moon.',
    },
    {
      id: 4,
      photo: 'assets/media/photo-04.jpg',
      chapter: 'mustard',
      chapterLabel: 'Mustard Fields',
      title: 'Fields of Gold',
      polaroidLabel: 'Sunset in gold',
      message: 'Endless yellow blossoms beneath a sunset sky, yet you remain the brightest sight of all.',
    },
    {
      id: 5,
      photo: 'assets/media/photo-05.jpg',
      chapter: 'mustard',
      chapterLabel: 'Mustard Fields',
      title: 'Wrapped in One Shawl',
      polaroidLabel: 'Our coziest home',
      message: 'Wrapped inside one warm shawl together — right here beside you is my favorite home in the world.',
    },
    {
      id: 6,
      photo: 'assets/media/photo-06.jpg',
      chapter: 'river',
      chapterLabel: 'By the River',
      title: 'Still Waters',
      polaroidLabel: 'Winter breeze',
      message: 'Quiet horizons, a cool winter breeze, and you right where you belong — beside me.',
    },
    {
      id: 7,
      photo: 'assets/media/photo-07.jpg',
      chapter: 'mustard',
      chapterLabel: 'Mustard Fields',
      title: 'Intertwined Hands',
      polaroidLabel: 'Always your hand',
      message: 'Every single time our fingers intertwine, my heart feels completely at peace.',
    },
    {
      id: 8,
      photo: 'assets/media/photo-08.jpg',
      chapter: 'mustard',
      chapterLabel: 'Mustard Fields',
      title: 'Brighter Than Spring',
      polaroidLabel: 'Blooming with you',
      message: 'In a sea of winter mustard flowers, your smile outshines every single petal, Moon.',
    },
    {
      id: 9,
      photo: 'assets/media/photo-09.jpg',
      chapter: 'mustard',
      chapterLabel: 'Mustard Fields',
      title: 'A Living Poem',
      polaroidLabel: 'Golden afternoon',
      message: 'Walking through golden fields with you feels like stepping straight into my favorite poem.',
    },
    {
      id: 10,
      photo: 'assets/media/photo-10.jpg',
      chapter: 'mist',
      chapterLabel: 'Misty Mornings',
      title: 'Sweet Winter Morning',
      polaroidLabel: 'Winter morning bliss',
      message: 'Chilly winter air and clay pots of sweetness — made a hundred times sweeter because you were there.',
    },
    {
      id: 11,
      photo: 'assets/media/photo-11.jpg',
      chapter: 'mist',
      chapterLabel: 'Misty Mornings',
      title: 'Sunrise Bench',
      polaroidLabel: 'Quiet sunrise',
      message: 'Sitting side by side watching the misty sunrise — even silence with you feels like magic.',
    },
    {
      id: 12,
      photo: 'assets/media/photo-12.jpg',
      chapter: 'mustard',
      chapterLabel: 'Mustard Fields',
      title: 'One Shawl, Two Hearts',
      polaroidLabel: 'Side by side',
      message: 'One shawl, two hearts, and a whole lifetime of quiet adventures waiting ahead of us.',
    },
    {
      id: 13,
      photo: 'assets/media/photo-13.jpg',
      chapter: 'mist',
      chapterLabel: 'Misty Mornings',
      title: 'Foggy Country Laughs',
      polaroidLabel: 'Warm smiles in fog',
      message: 'Your laughter on a foggy winter path turns the simplest morning into a memory I treasure forever.',
    },
    {
      id: 14,
      photo: 'assets/media/photo-14.jpg',
      chapter: 'mist',
      chapterLabel: 'Misty Mornings',
      title: 'Behind the Helmets',
      polaroidLabel: 'Winter ride',
      message: 'Even behind our helmets in the morning mist, I would recognize your sweet smile anywhere, Moon.',
    },
    {
      id: 15,
      photo: 'assets/media/photo-15.jpg',
      chapter: 'mist',
      chapterLabel: 'Misty Mornings',
      title: 'Our Favorite Road',
      polaroidLabel: 'Walking together',
      message: 'Every brick lane and winding road becomes my favorite destination when I walk it with you.',
    },
    {
      id: 16,
      photo: 'assets/media/photo-16.jpg',
      chapter: 'mist',
      chapterLabel: 'Misty Mornings',
      title: 'Partner in Every Season',
      polaroidLabel: 'My forever co-rider',
      message: 'Cozy winter coats, misty trees, and the best partner-in-crime I could ever dream of.',
    },
    {
      id: 17,
      photo: 'assets/media/photo-17.jpg',
      chapter: 'mist',
      chapterLabel: 'Misty Mornings',
      title: 'Caught in the Mist',
      polaroidLabel: 'Just looking at you',
      message: 'Stopping in the middle of the morning fog just to steal another quiet moment looking at you.',
    },
    {
      id: 18,
      photo: 'assets/media/photo-18.jpg',
      chapter: 'mist',
      chapterLabel: 'Misty Mornings',
      title: 'Every Mile Together',
      polaroidLabel: 'Into the mist',
      message: 'A misty brick road stretching into the morning — walk every single mile of this life with me.',
    },
    {
      id: 19,
      photo: 'assets/media/photo-19.jpg',
      chapter: 'mist',
      chapterLabel: 'Misty Mornings',
      title: 'Ready for the Ride',
      polaroidLabel: 'Before the next ride',
      message: 'Every journey we start together feels lighter, warmer, and brighter just because you are my wife.',
    },
    {
      id: 20,
      photo: 'assets/media/photo-20.jpg',
      chapter: 'mist',
      chapterLabel: 'Misty Mornings',
      title: 'Always Reaching for You',
      polaroidLabel: 'Forever yours, Sany',
      message: 'From foggy winter mornings to starry midnight skies, my hand will always be reaching for yours, Moon.',
    },
    {
      id: 21,
      photo: 'assets/media/photo-21.jpg',
      chapter: 'cafe',
      chapterLabel: 'Café & City Dates',
      title: 'Our Favorite Café Hug',
      polaroidLabel: 'Cozy café cuddle',
      message: 'Leaning right into my arms at our favorite café — nowhere else in the city feels as warm as this, Moon.',
    },
    {
      id: 22,
      photo: 'assets/media/photo-22.jpg',
      chapter: 'cafe',
      chapterLabel: 'Café & City Dates',
      title: 'Evening Bench Together',
      polaroidLabel: 'City evening date',
      message: 'Even sitting quietly on a city bench feels like a celebration when I am sitting beside you.',
    },
    {
      id: 23,
      photo: 'assets/media/photo-23.jpg',
      chapter: 'saree',
      chapterLabel: 'Saree & Heritage',
      title: 'Crimson & Gold Grace',
      polaroidLabel: 'My radiant bride',
      message: 'Wrapped in red and gold, you took my breath away all over again, Moon.',
    },
    {
      id: 24,
      photo: 'assets/media/photo-24.jpg',
      chapter: 'cafe',
      chapterLabel: 'Café & City Dates',
      title: 'Mirror Laughs & Memories',
      polaroidLabel: 'Good times together',
      message: 'Surrounded by laughter and friends, yet my heart still zooms straight in on your smile.',
    },
    {
      id: 25,
      photo: 'assets/media/photo-25.jpg',
      chapter: 'cafe',
      chapterLabel: 'Café & City Dates',
      title: 'City Lights After Dusk',
      polaroidLabel: 'Night walk with you',
      message: 'Under the glowing night lights of the city, walking shoulder to shoulder with you is pure peace.',
    },
    {
      id: 26,
      photo: 'assets/media/photo-26.jpg',
      chapter: 'cafe',
      chapterLabel: 'Café & City Dates',
      title: 'Table Full of Smiles',
      polaroidLabel: 'Café hangout',
      message: 'Good coffee, warm lights, and the happiest company — every outing shines brighter with you.',
    },
    {
      id: 27,
      photo: 'assets/media/photo-27.jpg',
      chapter: 'cafe',
      chapterLabel: 'Café & City Dates',
      title: 'Pizza Date Night',
      polaroidLabel: 'Our pizza date',
      message: 'Sharing slices and endless stories across the table — my favorite kind of date night, Moon.',
    },
    {
      id: 28,
      photo: 'assets/media/photo-28.jpg',
      chapter: 'cafe',
      chapterLabel: 'Café & City Dates',
      title: 'Midnight White Lilies',
      polaroidLabel: 'Flowers for my Moon',
      message: 'A fresh bouquet of white lilies in the night, still not half as lovely as the woman holding them.',
    },
    {
      id: 29,
      photo: 'assets/media/photo-29.jpg',
      chapter: 'saree',
      chapterLabel: 'Saree & Heritage',
      title: 'Matching in Crimson',
      polaroidLabel: 'Red & radiant',
      message: 'Dressed in matching crimson red — you make every ride and every moment look effortlessly romantic.',
    },
    {
      id: 30,
      photo: 'assets/media/photo-30.jpg',
      chapter: 'saree',
      chapterLabel: 'Saree & Heritage',
      title: 'Saree & Sunny Smiles',
      polaroidLabel: 'Crimson afternoon',
      message: 'Your gentle smile in that red saree is a photograph I carry in my heart every single day.',
    },
    {
      id: 31,
      photo: 'assets/media/photo-31.jpg',
      chapter: 'adventures',
      chapterLabel: 'Sweet Adventures',
      title: 'By the Quiet Tracks',
      polaroidLabel: 'Side by side',
      message: 'Following the quiet railway tracks together — wherever the path leads, I only want to walk it with you.',
    },
    {
      id: 32,
      photo: 'assets/media/photo-32.jpg',
      chapter: 'adventures',
      chapterLabel: 'Sweet Adventures',
      title: 'Afternoon Wanderlust',
      polaroidLabel: 'Our little escape',
      message: 'Little escapes away from the busy world, just your hand in mine and peaceful skies above.',
    },
    {
      id: 33,
      photo: 'assets/media/photo-33.jpg',
      chapter: 'adventures',
      chapterLabel: 'Sweet Adventures',
      title: 'Close Under the Leaves',
      polaroidLabel: 'Green garden glow',
      message: 'Standing close under soft green shade — every selfie with you becomes an instant favorite.',
    },
    {
      id: 34,
      photo: 'assets/media/photo-34.jpg',
      chapter: 'adventures',
      chapterLabel: 'Sweet Adventures',
      title: 'Playful Park Moments',
      polaroidLabel: 'Never stop laughing',
      message: 'With you, I never have to stop being playful — thank you for keeping joy alive in every day, Moon.',
    },
    {
      id: 35,
      photo: 'assets/media/photo-35.jpg',
      chapter: 'adventures',
      chapterLabel: 'Sweet Adventures',
      title: 'Swinging Under Tall Trees',
      polaroidLabel: 'Garden swing date',
      message: 'Sharing a quiet garden swing beneath tall trees — simple, unhurried, and completely ours.',
    },
    {
      id: 36,
      photo: 'assets/media/photo-36.jpg',
      chapter: 'cafe',
      chapterLabel: 'Café & City Dates',
      title: 'Midnight Glow Selfie',
      polaroidLabel: 'You light the night',
      message: 'Even in the deepest night, your presence lights up everything around me, my Moon.',
    },
    {
      id: 37,
      photo: 'assets/media/photo-37.jpg',
      chapter: 'cafe',
      chapterLabel: 'Café & City Dates',
      title: 'Sunlit Café Afternoon',
      polaroidLabel: 'Sweet afternoon',
      message: 'Warm sunlight streaming across our café table and your playful glance — pure happiness.',
    },
    {
      id: 38,
      photo: 'assets/media/photo-38.jpg',
      chapter: 'cafe',
      chapterLabel: 'Café & City Dates',
      title: 'Warm Light & Closer Smiles',
      polaroidLabel: 'Always smiling',
      message: 'I could spend a thousand afternoons right here just listening to you talk and laugh.',
    },
    {
      id: 39,
      photo: 'assets/media/photo-39.jpg',
      chapter: 'saree',
      chapterLabel: 'Saree & Heritage',
      title: 'Embrace in Magenta Silk',
      polaroidLabel: 'Right in my arms',
      message: 'Holding you close in your glowing magenta saree — this is what forever feels like, Moon.',
    },
    {
      id: 40,
      photo: 'assets/media/photo-40.jpg',
      chapter: 'saree',
      chapterLabel: 'Saree & Heritage',
      title: 'Under the Palm Canopy',
      polaroidLabel: 'Our favorite portrait',
      message: 'Looking down at you beneath the swaying palms, I realized again how lucky I am to call you my wife.',
    },
    {
      id: 41,
      photo: 'assets/media/photo-41.jpg',
      chapter: 'saree',
      chapterLabel: 'Saree & Heritage',
      title: 'Rides & Royal Colors',
      polaroidLabel: 'Adventure in silk',
      message: 'Two wheels, emerald fields, and you glowing in magenta — our best adventures always look like cinema.',
    },
    {
      id: 42,
      photo: 'assets/media/photo-42.jpg',
      chapter: 'saree',
      chapterLabel: 'Saree & Heritage',
      title: 'Quiet Moment by the Palms',
      polaroidLabel: 'Just the two of us',
      message: 'Just the two of us in a quiet green paradise, lost in each other’s eyes.',
    },
    {
      id: 43,
      photo: 'assets/media/photo-43.jpg',
      chapter: 'saree',
      chapterLabel: 'Saree & Heritage',
      title: 'Wrapped in Love & Green',
      polaroidLabel: 'My forever hug',
      message: 'Every hug with you resets the whole world and makes everything feel gentle and bright.',
    },
    {
      id: 44,
      photo: 'assets/media/photo-44.jpg',
      chapter: 'saree',
      chapterLabel: 'Saree & Heritage',
      title: 'Arms Around My Shoulders',
      polaroidLabel: 'Always by my side',
      message: 'Having your arms wrapped around me is the safest, sweetest feeling I have ever known.',
    },
    {
      id: 45,
      photo: 'assets/media/photo-45.jpg',
      chapter: 'saree',
      chapterLabel: 'Saree & Heritage',
      title: 'A Flower in Your Hair',
      polaroidLabel: 'Tucking blossoms for you',
      message: 'Tucking a yellow blossom into your hair by the red heritage arches — a memory I will cherish forever.',
    },
    {
      id: 46,
      photo: 'assets/media/photo-46.jpg',
      chapter: 'saree',
      chapterLabel: 'Saree & Heritage',
      title: 'Timeless Heritage Arches',
      polaroidLabel: 'Classic romance',
      message: 'Framed by timeless red arches and soft stone corridors, our love story feels just as eternal.',
    },
    {
      id: 47,
      photo: 'assets/media/photo-47.jpg',
      chapter: 'saree',
      chapterLabel: 'Saree & Heritage',
      title: 'On the Grand Steps',
      polaroidLabel: 'Blush pink & smiles',
      message: 'Sitting side by side on the grand white steps — you in blush pink looking like a dream come true.',
    },
    {
      id: 48,
      photo: 'assets/media/photo-48.jpg',
      chapter: 'saree',
      chapterLabel: 'Saree & Heritage',
      title: 'Sweet Heritage Selfie',
      polaroidLabel: 'Soft pink grace',
      message: 'Quiet smiles and warm hearts after wandering the historic corridors together, Moon.',
    },
    {
      id: 49,
      photo: 'assets/media/photo-49.jpg',
      chapter: 'adventures',
      chapterLabel: 'Sweet Adventures',
      title: 'Pink Ribbons & Open Roads',
      polaroidLabel: 'My favorite passenger',
      message: 'You riding right behind me with pink ribbons and the sweetest smile — every road belongs to us.',
    },
    {
      id: 50,
      photo: 'assets/media/photo-50.jpg',
      chapter: 'adventures',
      chapterLabel: 'Sweet Adventures',
      title: 'Close-Up Before Sunset',
      polaroidLabel: 'Golden ride selfie',
      message: 'Catching our breath on a breezy evening ride — thank you for sharing every mile with me.',
    },
    {
      id: 51,
      photo: 'assets/media/photo-51.jpg',
      chapter: 'adventures',
      chapterLabel: 'Sweet Adventures',
      title: 'Embrace at Pastel Sunset',
      polaroidLabel: 'Watching the sky fade',
      message: 'Holding you close as the sky turns soft pink and gold — I want to watch a thousand more sunsets like this with you.',
    },
    {
      id: 52,
      photo: 'assets/media/photo-52.jpg',
      chapter: 'cafe',
      chapterLabel: 'Café & City Dates',
      title: 'Candlelit Rooftop Evening',
      polaroidLabel: 'Warm night glow',
      message: 'Warm golden light under the midnight sky, just the two of us soaking in a quiet romantic evening.',
    },
    {
      id: 53,
      photo: 'assets/media/photo-53.jpg',
      chapter: 'saree',
      chapterLabel: 'Saree & Heritage',
      title: 'My Dearest Moon',
      polaroidLabel: 'The light of my life',
      message: 'This gentle look, those sparkling eyes — you are the prettiest chapter of my entire life, Moon.',
    },
    {
      id: 54,
      photo: 'assets/media/photo-54.jpg',
      chapter: 'saree',
      chapterLabel: 'Saree & Heritage',
      title: 'Gold Bangles & Forever Hands',
      polaroidLabel: 'Never letting go',
      message: 'Gold bangles clinking softly as your hand rests in mine — a promise I will hold onto forever.',
    },
    {
      id: 55,
      photo: 'assets/media/photo-55.jpg',
      chapter: 'cafe',
      chapterLabel: 'Café & City Dates',
      title: 'Evening Walk Together',
      polaroidLabel: 'Dressed up for dusk',
      message: 'Walking hand in hand as evening settles over the trees — everywhere feels right with you beside me.',
    },
    {
      id: 56,
      photo: 'assets/media/photo-56.jpg',
      chapter: 'cafe',
      chapterLabel: 'Café & City Dates',
      title: 'Forever My Favorite Date',
      polaroidLabel: 'All my love, Sany',
      message: 'No matter how many years pass, you will always be my favorite date, my best friend, and my wife, Moon.',
    },
  ];

  // Curated 12 showstopper memories across all chapters for "Our Love in 3D"
  const FEATURED_3D_IDS = [5, 39, 21, 28, 45, 51, 23, 3, 54, 35, 27, 11];

  // 11 Hidden Love Hotspots + 1 Secret Golden Rose matched to their real photos on snowy-city.jpg
  const CITY_HOTSPOTS = [
    { id: 'moon',            x: 59.8, y: 9.8,  memoryId: 5,  label: 'Under Our Crescent Moon' },
    { id: 'taxi',            x: 7.5,  y: 85.5, memoryId: 49, label: 'Yellow Midnight Ride' },
    { id: 'cafe',            x: 23.6, y: 78.2, memoryId: 21, label: 'Our Cozy Corner Café' },
    { id: 'cobalt-balc',     x: 17.2, y: 47.0, memoryId: 45, label: 'Blossom in Your Hair' },
    { id: 'cobalt-dormer',   x: 17.2, y: 20.8, memoryId: 51, label: 'Sunset Rooftop Hug' },
    { id: 'escape',          x: 39.2, y: 50.5, memoryId: 35, label: 'Midnight Fire Escape' },
    { id: 'cerulean-win',    x: 31.5, y: 62.5, memoryId: 28, label: 'Midnight White Lilies' },
    { id: 'walk-snow',       x: 31.8, y: 88.2, memoryId: 25, label: 'Night Walk Together' },
    { id: 'brownstone-top',  x: 61.8, y: 45.2, memoryId: 39, label: 'Embrace on the Balcony' },
    { id: 'brownstone-mid',  x: 61.8, y: 59.5, memoryId: 54, label: 'Gold Bangles & Hands Held' },
    { id: 'brownstone-dine', x: 61.8, y: 74.5, memoryId: 52, label: 'Candlelight Table for Two' },
    { id: 'secret',          x: 84.2, y: 81.2, secret: true, label: 'Secret Golden Rose at Flowers ✨' },
  ];

  // ------------------------------------------------------------------------
  // 2. State
  // ------------------------------------------------------------------------
  const STORAGE_KEY = 'love_in_the_city_found_v1';
  let foundSet = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (Array.isArray(saved)) saved.forEach((id) => foundSet.add(id));
  } catch (_) {}

  let activeMemoryIndex = 0;

  // ------------------------------------------------------------------------
  // 3. Full-Page Soft Bokeh Snowfall (Matching Reference snowfall.mp4)
  // ------------------------------------------------------------------------
  function initGlobalBokehSnow() {
    const canvas = document.getElementById('globalSnowCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width = window.innerWidth;
    let height = window.innerHeight;
    let scrollBoost = 0;
    let lastScrollY = window.scrollY;

    // Pre-render soft radial bokeh snow sprites for crisp 60fps performance
    function makeFlakeSprite(size, softness) {
      const c = document.createElement('canvas');
      c.width = size;
      c.height = size;
      const g = c.getContext('2d');
      const r = size / 2;
      const grad = g.createRadialGradient(r, r, r * (1 - softness), r, r, r);
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      grad.addColorStop(0.45, 'rgba(248, 240, 255, 0.55)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      g.fillStyle = grad;
      g.fillRect(0, 0, size, size);
      return c;
    }

    const sprites = [
      makeFlakeSprite(14, 0.72), // distant stardust snow
      makeFlakeSprite(26, 0.85), // midground soft snow
      makeFlakeSprite(52, 0.94), // foreground dreamy bokeh snow
    ];

    let flakes = [];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function seed() {
      const total = width < 768 ? 95 : 165;
      flakes = [];
      for (let i = 0; i < total; i++) {
        // 55% distant, 32% mid, 13% foreground large bokeh
        const roll = Math.random();
        const layer = roll < 0.55 ? 0 : roll < 0.87 ? 1 : 2;
        const size =
          layer === 0 ? Math.random() * 5 + 3 :
          layer === 1 ? Math.random() * 9 + 7 :
                        Math.random() * 18 + 14;
        flakes.push({
          layer,
          x: Math.random() * width,
          y: Math.random() * height,
          size,
          vy: (layer === 0 ? 0.35 : layer === 1 ? 0.75 : 1.35) + Math.random() * 0.45,
          vx: (Math.random() - 0.5) * (layer === 2 ? 0.65 : 0.35),
          phase: Math.random() * Math.PI * 2,
          swaySpeed: 0.008 + Math.random() * 0.012,
          swayAmp: layer === 2 ? 0.7 : 0.35,
          opacity:
            layer === 0 ? Math.random() * 0.42 + 0.16 :
            layer === 1 ? Math.random() * 0.48 + 0.22 :
                          Math.random() * 0.32 + 0.12,
        });
      }
    }

    resize();
    seed();
    window.addEventListener('resize', () => {
      resize();
      seed();
    });

    window.addEventListener('scroll', () => {
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      scrollBoost = Math.max(-6, Math.min(6, scrollBoost + dy * 0.04));
    }, { passive: true });

    function frame() {
      ctx.clearRect(0, 0, width, height);
      scrollBoost *= 0.92;

      for (const f of flakes) {
        f.phase += f.swaySpeed;
        const parallax = f.layer === 0 ? 0.25 : f.layer === 1 ? 0.6 : 1.2;
        f.y += f.vy - scrollBoost * parallax * 0.45;
        f.x += f.vx + Math.sin(f.phase) * f.swayAmp;

        if (f.y > height + f.size) {
          f.y = -f.size;
          f.x = Math.random() * width;
        } else if (f.y < -f.size * 2) {
          f.y = height + f.size;
          f.x = Math.random() * width;
        }
        if (f.x < -f.size) f.x = width + f.size;
        if (f.x > width + f.size) f.x = -f.size;

        ctx.globalAlpha = f.opacity;
        ctx.drawImage(sprites[f.layer], f.x - f.size / 2, f.y - f.size / 2, f.size, f.size);
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  // ------------------------------------------------------------------------
  // 4. Custom Pink Ring Cursor (Desktop)
  // ------------------------------------------------------------------------
  function initCustomCursor() {
    const ring = document.getElementById('cursorRing');
    if (!ring || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    document.body.classList.add('custom-cursor-active');
    let targetX = -100, targetY = -100;
    let curX = -100, curY = -100;
    let visible = false;

    window.addEventListener('mousemove', (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        visible = true;
        ring.classList.add('is-visible');
      }
      const interactive = e.target.closest('a, button, .fan-card, .gallery-card, .love3d-card, textarea, input');
      ring.classList.toggle('is-hovering', Boolean(interactive));
    });

    document.addEventListener('mouseleave', () => {
      visible = false;
      ring.classList.remove('is-visible');
    });

    function tick() {
      curX += (targetX - curX) * 0.22;
      curY += (targetY - curY) * 0.22;
      const w = ring.offsetWidth / 2;
      const h = ring.offsetHeight / 2;
      ring.style.transform = `translate3d(${curX - w}px, ${curY - h}px, 0)`;
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // ------------------------------------------------------------------------
  // 5. Background Song — YouTube IFrame Player ("Perfect" - 2Vv-BfVoq4g)
  //    with Autoplay, Seamless Gesture Unlock & Local MP3 Fallback
  // ------------------------------------------------------------------------
  function initRomanticMusic() {
    const btn = document.getElementById('audioToggle');
    const label = document.getElementById('audioStatusLabel');
    const fallbackAudio = document.getElementById('bgMusic');
    const unlockToast = document.getElementById('musicUnlockToast');
    if (!btn) return;

    const YT_VIDEO_ID = '2Vv-BfVoq4g';
    const YT_START_SECONDS = 32; // Starts right at "Well, I found a girl, beautiful and sweet..."
    let ytPlayer = null;
    let ytReady = false;
    let hasStartedOnce = false;
    let useFallback = false;
    let isMuted = false;
    let isPlaying = false;

    if (fallbackAudio) {
      fallbackAudio.loop = true;
      fallbackAudio.volume = 0.85;
    }

    function syncUI(playing) {
      isPlaying = Boolean(playing);
      const active = !isMuted && isPlaying;
      btn.classList.toggle('is-playing', active);
      btn.setAttribute('aria-pressed', String(active));
      if (label) {
        if (isMuted) label.textContent = 'Music Off';
        else label.textContent = active ? 'Music On' : 'Play Music';
      }
      if (unlockToast) {
        unlockToast.hidden = isMuted || active;
      }
    }

    function playFallback() {
      useFallback = true;
      if (!fallbackAudio || isMuted) {
        syncUI(false);
        return;
      }
      fallbackAudio.muted = false;
      fallbackAudio
        .play()
        .then(() => {
          syncUI(true);
          removeUnlockListeners();
        })
        .catch(() => syncUI(false));
    }

    function attemptPlay() {
      if (isMuted) {
        syncUI(false);
        return;
      }
      if (useFallback) {
        playFallback();
        return;
      }
      if (ytPlayer && ytReady) {
        try {
          ytPlayer.setVolume(85);
          ytPlayer.unMute();
          if (!hasStartedOnce) {
            ytPlayer.seekTo(YT_START_SECONDS, true);
            hasStartedOnce = true;
          }
          ytPlayer.playVideo();
        } catch (_) {
          playFallback();
        }
      }
    }

    function pauseMusic() {
      if (useFallback && fallbackAudio) {
        fallbackAudio.pause();
      } else if (ytPlayer && ytReady) {
        try {
          ytPlayer.pauseVideo();
        } catch (_) {}
      }
      syncUI(false);
    }

    function unlockOnInteraction(e) {
      if (e && e.target && e.target.closest && e.target.closest('#audioToggle')) return;
      if (isMuted || isPlaying) return;
      attemptPlay();
    }

    function removeUnlockListeners() {
      window.removeEventListener('pointerdown', unlockOnInteraction);
      window.removeEventListener('click', unlockOnInteraction);
      window.removeEventListener('touchstart', unlockOnInteraction);
      window.removeEventListener('keydown', unlockOnInteraction);
    }

    window.addEventListener('pointerdown', unlockOnInteraction, { passive: true });
    window.addEventListener('click', unlockOnInteraction, { passive: true });
    window.addEventListener('touchstart', unlockOnInteraction, { passive: true });
    window.addEventListener('keydown', unlockOnInteraction, { passive: true });

    unlockToast?.addEventListener('click', (e) => {
      e.stopPropagation();
      isMuted = false;
      attemptPlay();
    });

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (isMuted || !isPlaying) {
        isMuted = false;
        attemptPlay();
      } else {
        isMuted = true;
        pauseMusic();
      }
    });

    function createYTPlayer() {
      if (ytPlayer || !window.YT || !window.YT.Player) return;
      ytPlayer = new window.YT.Player('ytMusicPlayer', {
        height: '200',
        width: '200',
        videoId: YT_VIDEO_ID,
        playerVars: {
          autoplay: 1,
          start: YT_START_SECONDS,
          loop: 1,
          playlist: YT_VIDEO_ID,
          controls: 0,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
          origin: window.location.origin,
        },
        events: {
          onReady: () => {
            ytReady = true;
            attemptPlay();
            // If browser blocked unmuted autoplay, show the gentle one-tap prompt
            setTimeout(() => {
              if (!isPlaying && !isMuted) syncUI(false);
            }, 950);
          },
          onStateChange: (event) => {
            const S = window.YT.PlayerState;
            if (event.data === S.PLAYING) {
              syncUI(true);
              removeUnlockListeners();
            } else if (event.data === S.ENDED) {
              if (!isMuted) {
                ytPlayer.seekTo(YT_START_SECONDS, true);
                ytPlayer.playVideo();
              }
            } else if (event.data === S.PAUSED || event.data === S.CUED) {
              syncUI(false);
            }
          },
          onError: (event) => {
            // If YouTube embed fails or is restricted (101/150), fall back smoothly to local theme.mp3
            window.__ytMusicError = event?.data ?? 'unknown';
            playFallback();
          },
        },
      });
    }

    // Hook official YouTube IFrame API ready callback
    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevReady === 'function') prevReady();
      createYTPlayer();
    };

    if (window.YT && window.YT.Player) {
      createYTPlayer();
    } else {
      // Fallback safety timeout if YouTube script can't load at all
      setTimeout(() => {
        if (!ytReady && !useFallback) {
          if (window.YT && window.YT.Player) createYTPlayer();
          else playFallback();
        }
      }, 5000);
    }
  }

  // ------------------------------------------------------------------------
  // 6. Celebration Burst (Pink Hearts & Gold Sparkles)
  // ------------------------------------------------------------------------
  const celebrationCanvas = document.getElementById('celebrationCanvas');
  const celebrationCtx = celebrationCanvas ? celebrationCanvas.getContext('2d') : null;
  let burstParticles = [];
  let burstRunning = false;

  function resizeCelebration() {
    if (!celebrationCanvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    celebrationCanvas.width = window.innerWidth * dpr;
    celebrationCanvas.height = window.innerHeight * dpr;
    celebrationCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeCelebration();
  window.addEventListener('resize', resizeCelebration);

  function drawMiniHeart(ctx, x, y, size, color, rot, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.fillStyle = color;
    ctx.beginPath();
    const s = size;
    ctx.moveTo(0, s * 0.35);
    ctx.bezierCurveTo(-s, -s * 0.35, -s * 0.55, -s, 0, -s * 0.3);
    ctx.bezierCurveTo(s * 0.55, -s, s, -s * 0.35, 0, s * 0.35);
    ctx.fill();
    ctx.restore();
  }

  function triggerCelebration(originX = window.innerWidth / 2, originY = window.innerHeight / 2, amount = 42) {
    if (!celebrationCtx) return;
    const colors = ['#FE85C8', '#F53578', '#FFD0A2', '#FFFFFF', '#FFB8DF'];
    for (let i = 0; i < amount; i++) {
      const angle = (Math.PI * 2 * i) / amount + (Math.random() - 0.5) * 0.35;
      const speed = Math.random() * 6.5 + 2.5;
      burstParticles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.4,
        size: Math.random() * 9 + 5,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.14,
        alpha: 1,
        color: colors[i % colors.length],
        isHeart: i % 3 !== 0,
      });
    }
    if (!burstRunning) {
      burstRunning = true;
      requestAnimationFrame(stepBurst);
    }
  }

  function stepBurst() {
    if (!celebrationCtx) return;
    celebrationCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    burstParticles = burstParticles.filter((p) => p.alpha > 0.02);
    for (const p of burstParticles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.14;
      p.vx *= 0.985;
      p.rot += p.vrot;
      p.alpha -= 0.015;
      if (p.isHeart) {
        drawMiniHeart(celebrationCtx, p.x, p.y, p.size, p.color, p.rot, p.alpha);
      } else {
        celebrationCtx.save();
        celebrationCtx.globalAlpha = Math.max(0, p.alpha);
        celebrationCtx.fillStyle = p.color;
        celebrationCtx.beginPath();
        celebrationCtx.arc(p.x, p.y, p.size * 0.32, 0, Math.PI * 2);
        celebrationCtx.fill();
        celebrationCtx.restore();
      }
    }
    if (burstParticles.length > 0) {
      requestAnimationFrame(stepBurst);
    } else {
      burstRunning = false;
      celebrationCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  // ------------------------------------------------------------------------
  // 7. 3D Scroll Parallax on Hero Locket, Gold Bow, and Keyhole Portal
  // ------------------------------------------------------------------------
  function initHeroAndKeyhole3DScroll() {
    const heroLocket = document.getElementById('heroLocket3D');
    const heroBow = document.getElementById('heroBow3D');
    const keyholeSection = document.getElementById('keyholeSection');
    const keyholePortal = document.getElementById('keyholePortal');

    function update() {
      const sy = window.scrollY;
      const vh = window.innerHeight || 900;

      // Hero 3D Locket tilts gracefully in 3D space as Moon scrolls down
      if (heroLocket) {
        const p = Math.min(1, Math.max(0, sy / (vh * 0.85)));
        const rotX = p * 22;
        const rotY = Math.sin(p * Math.PI) * 14;
        const tz = -p * 110;
        const ty = p * 55;
        heroLocket.style.transform = `translate3d(0, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      }

      // 3D Gold Cupid Bow smooth perspective reveal
      if (heroBow) {
        const rect = heroBow.getBoundingClientRect();
        const centerOffset = (rect.top + rect.height / 2 - vh / 2) / vh;
        const clamped = Math.max(-1, Math.min(1, centerOffset));
        heroBow.style.transform = `perspective(1000px) rotateX(${(-clamped * 24).toFixed(2)}deg) scale(${(1 - Math.abs(clamped) * 0.08).toFixed(3)})`;
      }

      // Keyhole portal zoom bloom
      if (keyholeSection && keyholePortal) {
        const rect = keyholeSection.getBoundingClientRect();
        const total = Math.max(1, keyholeSection.offsetHeight - vh);
        const progress = Math.min(1, Math.max(0, -rect.top / total));
        const scale = 0.85 + Math.pow(progress, 1.55) * 4.4;
        const opacity = progress < 0.72 ? 1 : Math.max(0, 1 - (progress - 0.72) / 0.28);
        keyholePortal.style.transform = `scale(${scale.toFixed(3)})`;
        keyholePortal.style.opacity = opacity.toFixed(3);
      }
    }

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
  }

  // ------------------------------------------------------------------------
  // 8. NEW SHOWSTOPPER: "Our Love in 3D" Scroll-Scrubbed 3D Photo Carousel
  // ------------------------------------------------------------------------
  function initLove3DScrollStage() {
    const section = document.getElementById('love-3d');
    const track = document.getElementById('love3dTrack');
    const ornament = document.getElementById('love3dOrnament');
    const dotsWrap = document.getElementById('love3dDots');
    const activeChapterEl = document.getElementById('love3dActiveChapter');
    const activeCaptionEl = document.getElementById('love3dActiveCaption');
    const prevBtn = document.getElementById('love3dPrev');
    const nextBtn = document.getElementById('love3dNext');

    if (!section || !track) return;

    const featured = FEATURED_3D_IDS.map((id) => MEMORIES.find((m) => m.id === id)).filter(Boolean);
    const cards = [];
    const dots = [];

    featured.forEach((mem, idx) => {
      const memIndex = MEMORIES.findIndex((m) => m.id === mem.id);
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'love3d-card';
      card.setAttribute('aria-label', `Open 3D love card: ${mem.title}`);
      card.innerHTML = `
        <div class="love3d-card-img-wrap">
          <img src="${mem.photo}" alt="${mem.title} — Moon and Sany" />
          <span class="love3d-card-shine" aria-hidden="true"></span>
        </div>
        <div class="love3d-card-bar">
          <span class="love3d-card-title">${mem.title}</span>
          <span class="love3d-card-heart" aria-hidden="true">&hearts;</span>
        </div>
      `;
      card.addEventListener('click', () => {
        if (Math.abs(idx - currentFloatIndex) < 0.45) {
          openValentineModal(memIndex);
        } else {
          scrollTo3DCard(idx);
        }
      });
      track.appendChild(card);
      cards.push(card);

      if (dotsWrap) {
        const dot = document.createElement('span');
        dot.className = 'love3d-dot';
        dotsWrap.appendChild(dot);
        dots.push(dot);
      }
    });

    let currentFloatIndex = 0;

    function scrollTo3DCard(targetIdx) {
      const clamped = Math.max(0, Math.min(featured.length - 1, targetIdx));
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const targetY = sectionTop + (clamped / (featured.length - 1)) * scrollable;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }

    prevBtn?.addEventListener('click', () => scrollTo3DCard(Math.round(currentFloatIndex) - 1));
    nextBtn?.addEventListener('click', () => scrollTo3DCard(Math.round(currentFloatIndex) + 1));

    // Touch horizontal swipe support on mobile for the 3D carousel
    let touchStartX = 0;
    let touchStartY = 0;
    track.addEventListener('touchstart', (e) => {
      if (!e.touches.length) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });
    track.addEventListener('touchend', (e) => {
      if (!e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
        scrollTo3DCard(Math.round(currentFloatIndex) + (dx < 0 ? 1 : -1));
      }
    }, { passive: true });

    function update3DCarousel() {
      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      currentFloatIndex = progress * (featured.length - 1);
      const nearest = Math.round(currentFloatIndex);

      const isCompact = window.innerWidth <= 680;
      const spreadX = isCompact ? Math.max(155, window.innerWidth * 0.44) : Math.min(285, window.innerWidth * 0.23);

      cards.forEach((card, i) => {
        const d = i - currentFloatIndex; // 0 = center
        const absD = Math.abs(d);
        const tx = d * spreadX;
        const ty = Math.pow(absD, 1.4) * 14;
        const tz = 48 - absD * 180;
        const rotY = Math.max(-56, Math.min(56, -d * 30));
        const rotZ = d * 3.2;
        const scale = Math.max(0.68, 1.0 - absD * 0.13);
        const opacity = absD > 2.6 ? 0 : Math.max(0.15, 1 - absD * 0.32);
        const blur = absD < 0.35 ? 0 : Math.min(3.5, (absD - 0.35) * 1.4);

        card.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        card.style.opacity = opacity.toFixed(3);
        card.style.filter = blur > 0.1 ? `blur(${blur.toFixed(2)}px)` : 'none';
        card.style.zIndex = String(100 - Math.round(absD * 10));
        card.style.pointerEvents = absD > 2.2 ? 'none' : 'auto';
        card.classList.toggle('is-center', absD < 0.42);
      });

      // Rotate the floating 3D Twin-Heart ornament gently with scroll progress
      if (ornament) {
        const orbRotY = (progress - 0.5) * 44;
        const orbRotZ = (progress - 0.5) * 14;
        const orbScale = 0.94 + Math.sin(progress * Math.PI) * 0.14;
        ornament.style.transform = `translate(-50%, -50%) perspective(1100px) rotateY(${orbRotY.toFixed(2)}deg) rotateZ(${orbRotZ.toFixed(2)}deg) scale(${orbScale.toFixed(3)})`;
      }

      const activeMem = featured[nearest];
      if (activeMem) {
        if (activeChapterEl) activeChapterEl.textContent = `${activeMem.chapterLabel} • ${nearest + 1} / ${featured.length}`;
        if (activeCaptionEl) activeCaptionEl.textContent = activeMem.message;
      }

      dots.forEach((dot, i) => dot.classList.toggle('is-active', i === nearest));
    }

    update3DCarousel();
    window.addEventListener('scroll', update3DCarousel, { passive: true });
    window.addEventListener('resize', update3DCarousel);
  }

  // ------------------------------------------------------------------------
  // 9. Interactive 3D Mouse Tilt + Scroll-Reveal Observer
  // ------------------------------------------------------------------------
  let revealObserver = null;

  function observeScrollReveal(el) {
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
    }
    revealObserver.observe(el);
  }

  function attach3DMouseTilt(el, maxDeg = 8) {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      const rotY = px * maxDeg * 2;
      const rotX = -py * maxDeg * 2;
      el.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-6px) scale(1.02)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  }

  function init3DTiltAndReveals() {
    document.querySelectorAll('.tilt-3d').forEach((el) => attach3DMouseTilt(el, 7));
    document.querySelectorAll('.scroll-reveal-3d').forEach((el) => observeScrollReveal(el));
  }

  // ------------------------------------------------------------------------
  // 10. Interactive Fanned Card Deck ("What's inside my love")
  // ------------------------------------------------------------------------
  function initGiftDeck() {
    const cards = Array.from(document.querySelectorAll('.fan-card'));
    if (!cards.length) return;

    function setActive(card) {
      cards.forEach((c) => c.classList.toggle('is-active', c === card));
    }

    cards.forEach((card) => {
      card.addEventListener('mouseenter', () => setActive(card));
      card.addEventListener('focus', () => setActive(card));
      card.addEventListener('click', () => {
        setActive(card);
        const action = card.dataset.action;
        if (action === 'scroll-city') {
          document.getElementById('city-game')?.scrollIntoView({ behavior: 'smooth' });
        } else if (action === 'scroll-3d') {
          document.getElementById('love-3d')?.scrollIntoView({ behavior: 'smooth' });
        } else if (action === 'scroll-gallery') {
          document.getElementById('memory-gallery')?.scrollIntoView({ behavior: 'smooth' });
        } else if (action === 'open-secret') {
          openSecretModal();
        }
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          card.click();
        }
      });
    });
  }

  // ------------------------------------------------------------------------
  // 11. Interactive Snowy City Hidden-Love Game
  // ------------------------------------------------------------------------
  function initCityGame() {
    const container = document.getElementById('cityHotspots');
    const countText = document.getElementById('foundCountText');
    const countTextMobile = document.getElementById('foundCountTextMobile');
    const hintBtn = document.getElementById('hintBtn');
    const hintBtnMobile = document.getElementById('hintBtnMobile');
    const hudGrandBtn = document.getElementById('hudGrandBtn');
    const hudGrandBtnMobile = document.getElementById('hudGrandBtnMobile');
    const viewport = document.getElementById('cityViewport');
    const landmarkBtns = Array.from(document.querySelectorAll('[data-city-jump]'));
    if (!container) return;

    const regularHotspots = CITY_HOTSPOTS.filter((h) => !h.secret);

    function updateCounter() {
      const n = regularHotspots.filter((h) => foundSet.has(h.id)).length;
      if (countText) {
        countText.textContent =
          n === regularHotspots.length
            ? `All ${regularHotspots.length} / ${regularHotspots.length} moments!`
            : `${n} / ${regularHotspots.length} moments`;
      }
      if (countTextMobile) {
        countTextMobile.textContent = `${n} / ${regularHotspots.length}`;
      }
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(foundSet)));
      } catch (_) {}
    }

    CITY_HOTSPOTS.forEach((spot) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hotspot-btn' + (spot.secret ? ' hotspot-secret' : '');
      btn.style.left = `${spot.x}%`;
      btn.style.top = `${spot.y}%`;
      btn.dataset.spotId = spot.id;
      btn.setAttribute('aria-label', spot.label);

      if (foundSet.has(spot.id)) {
        btn.classList.add('is-found');
      }

      btn.innerHTML = `
        <span class="hotspot-glint" aria-hidden="true"></span>
        <span class="hotspot-found-badge" aria-hidden="true">
          ${spot.secret ? '&#10022;' : '&hearts;'}
        </span>
        <span class="hotspot-tooltip">${spot.label}</span>
      `;

      btn.addEventListener('click', () => {
        const rect = btn.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;

        btn.classList.remove('is-hinted');

        if (spot.secret) {
          btn.classList.add('is-found');
          triggerCelebration(cx, cy, 65);
          openSecretModal();
          return;
        }

        const wasNew = !foundSet.has(spot.id);
        foundSet.add(spot.id);
        btn.classList.add('is-found');
        updateCounter();
        triggerCelebration(cx, cy, wasNew ? 36 : 18);

        const memIndex = MEMORIES.findIndex((m) => m.id === spot.memoryId);
        openValentineModal(memIndex >= 0 ? memIndex : 0);

        if (wasNew && regularHotspots.every((h) => foundSet.has(h.id))) {
          setTimeout(() => {
            triggerCelebration(window.innerWidth / 2, window.innerHeight * 0.35, 80);
          }, 550);
        }
      });

      container.appendChild(btn);
    });

    updateCounter();

    function triggerHint() {
      const unfound = regularHotspots.filter((h) => !foundSet.has(h.id));
      const targetSpot = unfound.length ? unfound[Math.floor(Math.random() * unfound.length)] : CITY_HOTSPOTS.find((h) => h.secret);
      if (!targetSpot) return;
      document.querySelectorAll('.hotspot-btn.is-hinted').forEach((el) => el.classList.remove('is-hinted'));
      const targetEl = container.querySelector(`[data-spot-id="${targetSpot.id}"]`);
      if (targetEl) {
        targetEl.classList.add('is-hinted');
        if (viewport && window.innerWidth <= 960) {
          const targetLeft = (targetSpot.x / 100) * viewport.scrollWidth - viewport.clientWidth / 2;
          viewport.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
        } else {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
        setTimeout(() => targetEl.classList.remove('is-hinted'), 4500);
      }
    }

    hintBtn?.addEventListener('click', triggerHint);
    hintBtnMobile?.addEventListener('click', triggerHint);
    hudGrandBtn?.addEventListener('click', () => openSecretModal());
    hudGrandBtnMobile?.addEventListener('click', () => openSecretModal());

    // Mobile horizontal pan + landmark quick-jump pills
    function syncActiveLandmark() {
      if (!viewport || !landmarkBtns.length) return;
      const maxScroll = Math.max(1, viewport.scrollWidth - viewport.clientWidth);
      const ratio = viewport.scrollLeft / maxScroll;
      let closestBtn = landmarkBtns[0];
      let bestDist = Infinity;
      landmarkBtns.forEach((b) => {
        const d = Math.abs(ratio - Number(b.dataset.cityJump));
        if (d < bestDist) {
          bestDist = d;
          closestBtn = b;
        }
      });
      landmarkBtns.forEach((b) => b.classList.toggle('is-active', b === closestBtn));
    }

    if (viewport && window.innerWidth <= 960) {
      requestAnimationFrame(() => {
        viewport.scrollLeft = Math.max(0, (viewport.scrollWidth - viewport.clientWidth) * 0.62);
        syncActiveLandmark();
      });
      viewport.addEventListener('scroll', syncActiveLandmark, { passive: true });
    }

    landmarkBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!viewport) return;
        const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
        viewport.scrollTo({ left: maxScroll * Number(btn.dataset.cityJump), behavior: 'smooth' });
      });
    });

    document.querySelectorAll('[data-pan]').forEach((panBtn) => {
      panBtn.addEventListener('click', () => {
        if (!viewport) return;
        const dir = panBtn.dataset.pan === 'left' ? -240 : 240;
        viewport.scrollBy({ left: dir, behavior: 'smooth' });
      });
    });
  }

  function initMobileNav() {
    const btn = document.getElementById('mobileMenuBtn');
    const drawer = document.getElementById('mobileNavDrawer');
    const letterBtn = document.getElementById('mobileOpenLetterBtn');
    if (!btn || !drawer) return;

    function closeDrawer() {
      drawer.hidden = true;
      btn.setAttribute('aria-expanded', 'false');
    }

    btn.addEventListener('click', () => {
      const opening = drawer.hidden;
      drawer.hidden = !opening;
      btn.setAttribute('aria-expanded', String(opening));
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    letterBtn?.addEventListener('click', () => {
      closeDrawer();
      openSecretModal();
    });
  }

  // ------------------------------------------------------------------------
  // 12. Complete 20-Photo Love Album with 3D Scroll Reveal + 3D Tilt
  // ------------------------------------------------------------------------
  function initGallery() {
    const grid = document.getElementById('galleryGrid');
    const filterBtns = Array.from(document.querySelectorAll('.chapter-filters .filter-pill'));
    if (!grid) return;

    function render(chapter) {
      grid.innerHTML = '';
      const filtered = chapter === 'all' ? MEMORIES : MEMORIES.filter((m) => m.chapter === chapter);

      const isTouchOnly = window.matchMedia('(hover: none)').matches;

      filtered.forEach((memory, i) => {
        const idx = MEMORIES.findIndex((m) => m.id === memory.id);
        const card = document.createElement('article');
        card.setAttribute('role', 'button');
        card.tabIndex = 0;
        card.className = 'gallery-card scroll-reveal-3d';
        card.style.transitionDelay = `${(i % 4) * 55}ms`;
        card.setAttribute('aria-label', `Flip and open love note for ${memory.title}`);
        card.innerHTML = `
          <div class="gallery-card-inner">
            <div class="gallery-card-face gallery-card-front">
              <div class="gallery-thumb">
                <img src="${memory.photo}" alt="${memory.title} — Moon and Sany" loading="lazy" />
                <span class="gallery-heart-pill" aria-hidden="true">&hearts;</span>
              </div>
              <div class="gallery-meta">
                <p class="gallery-chapter">${memory.chapterLabel} &bull; #${String(memory.id).padStart(2, '0')}</p>
                <h3 class="gallery-caption">${memory.title}</h3>
              </div>
            </div>
            <div class="gallery-card-face gallery-card-back">
              <span class="gallery-back-frame" aria-hidden="true"></span>
              <div class="gallery-back-top">
                <span class="gallery-back-heart" aria-hidden="true">&hearts;</span>
                <span class="gallery-back-chapter">${memory.chapterLabel} &bull; #${String(memory.id).padStart(2, '0')}</span>
              </div>
              <div class="gallery-back-body">
                <h3 class="gallery-back-title">${memory.title}</h3>
                <p class="gallery-back-note">&ldquo;${memory.message}&rdquo;</p>
              </div>
              <div class="gallery-back-footer">
                <span class="gallery-back-sign">— Sany &hearts; Moon</span>
                <span class="gallery-back-cta">Open Envelope &rarr;</span>
              </div>
            </div>
          </div>
        `;
        card.addEventListener('click', (e) => {
          if (isTouchOnly && !card.classList.contains('is-flipped')) {
            e.preventDefault();
            grid.querySelectorAll('.gallery-card.is-flipped').forEach((c) => {
              if (c !== card) c.classList.remove('is-flipped');
            });
            card.classList.add('is-flipped');
            return;
          }
          openValentineModal(idx);
        });
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openValentineModal(idx);
          }
        });
        grid.appendChild(card);
        observeScrollReveal(card);
      });
    }

    render('all');

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => {
          b.classList.toggle('is-active', b === btn);
          b.setAttribute('aria-selected', String(b === btn));
        });
        render(btn.dataset.chapter || 'all');
      });
    });
  }

  // ------------------------------------------------------------------------
  // 13. 3D Heart Envelope Love Modal + PNG Keepsake Exporter
  // ------------------------------------------------------------------------
  const valentineModal = document.getElementById('valentineModal');
  const heartEnvelope = document.getElementById('heartEnvelope');
  const valentinePhoto = document.getElementById('valentinePhoto');
  const polaroidCaption = document.getElementById('polaroidCaption');
  const valentineMessageText = document.getElementById('valentineMessageText');
  const valentineChapterBadge = document.getElementById('valentineChapterBadge');
  const modalStepCounter = document.getElementById('modalStepCounter');
  const personalNoteInput = document.getElementById('personalNoteInput');
  const keepsakeFeedback = document.getElementById('keepsakeFeedback');

  function renderMemoryInModal(index) {
    activeMemoryIndex = (index + MEMORIES.length) % MEMORIES.length;
    const mem = MEMORIES[activeMemoryIndex];
    if (valentinePhoto) {
      valentinePhoto.src = mem.photo;
      valentinePhoto.alt = `${mem.title} — Moon and Sany`;
    }
    if (polaroidCaption) polaroidCaption.textContent = mem.polaroidLabel;
    if (valentineMessageText) valentineMessageText.textContent = mem.message;
    if (valentineChapterBadge) {
      valentineChapterBadge.textContent = `Love Moment #${mem.id} • ${mem.chapterLabel}`;
    }
    if (modalStepCounter) {
      modalStepCounter.textContent = `${activeMemoryIndex + 1} / ${MEMORIES.length}`;
    }
    if (personalNoteInput) personalNoteInput.value = '';
    if (keepsakeFeedback) keepsakeFeedback.textContent = '';

    if (heartEnvelope) {
      heartEnvelope.classList.remove('is-open');
      void heartEnvelope.offsetWidth;
      requestAnimationFrame(() => heartEnvelope.classList.add('is-open'));
    }
  }

  function openValentineModal(index = 0) {
    if (!valentineModal) return;
    closeAllModals();
    valentineModal.hidden = false;
    document.documentElement.classList.add('modal-open');
    document.body.classList.add('modal-open');
    renderMemoryInModal(index);
  }

  function closeValentineModal() {
    if (!valentineModal) return;
    valentineModal.hidden = true;
    document.documentElement.classList.remove('modal-open');
    document.body.classList.remove('modal-open');
  }

  function exportKeepsakeCard() {
    const mem = MEMORIES[activeMemoryIndex];
    const customNote = (personalNoteInput?.value || '').trim();
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = 900;
      c.height = 1220;
      const ctx = c.getContext('2d');

      ctx.fillStyle = '#010822';
      ctx.fillRect(0, 0, c.width, c.height);

      const glow = ctx.createRadialGradient(450, 420, 40, 450, 420, 460);
      glow.addColorStop(0, 'rgba(254, 133, 200, 0.34)');
      glow.addColorStop(1, 'rgba(1, 8, 34, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, c.width, c.height);

      for (let i = 0; i < 90; i++) {
        ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.45 + 0.1})`;
        ctx.beginPath();
        ctx.arc(Math.random() * 900, Math.random() * 1220, Math.random() * 2.5 + 0.8, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#FE85C8';
      ctx.font = '400 54px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('Moon & Sany — Love', 450, 102);

      ctx.save();
      ctx.translate(450, 460);
      ctx.rotate(-0.025);
      ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
      ctx.shadowBlur = 45;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(-260, -310, 520, 620);
      ctx.shadowBlur = 0;

      const frameW = 476, frameH = 510;
      const scale = Math.max(frameW / img.width, frameH / img.height);
      const sw = frameW / scale;
      const sh = frameH / scale;
      const sx = (img.width - sw) / 2;
      const sy = Math.max(0, (img.height - sh) * 0.2);
      ctx.drawImage(img, sx, sy, sw, sh, -238, -288, frameW, frameH);

      ctx.fillStyle = '#332236';
      ctx.font = 'italic 30px Georgia, serif';
      ctx.fillText(mem.polaroidLabel, 0, 275);
      ctx.restore();

      const noteText = customNote || mem.message;
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'italic 32px Georgia, serif';
      const words = noteText.split(' ');
      let line = '';
      let y = 890;
      for (const word of words) {
        const test = line ? `${line} ${word}` : word;
        if (ctx.measureText(test).width > 720) {
          ctx.fillText(line, 450, y);
          line = word;
          y += 46;
        } else {
          line = test;
        }
      }
      if (line) ctx.fillText(line, 450, y);

      ctx.fillStyle = '#FE85C8';
      ctx.font = 'italic 28px Georgia, serif';
      ctx.fillText('— With all my love, Sany ♥', 450, Math.min(1155, y + 72));

      const link = document.createElement('a');
      link.download = `moon-and-sany-love-${String(mem.id).padStart(2, '0')}.png`;
      link.href = c.toDataURL('image/png');
      link.click();

      triggerCelebration(window.innerWidth / 2, window.innerHeight * 0.65, 50);
      if (keepsakeFeedback) {
        keepsakeFeedback.textContent = 'Love keepsake card saved! ♥';
      }
    };
    img.src = mem.photo;
  }

  // ------------------------------------------------------------------------
  // 15. Secret Golden Rose Love Letter Modal
  // ------------------------------------------------------------------------
  const secretModal = document.getElementById('secretModal');

  function openSecretModal() {
    if (!secretModal) return;
    closeAllModals();
    secretModal.hidden = false;
    document.documentElement.classList.add('modal-open');
    document.body.classList.add('modal-open');
    triggerCelebration(window.innerWidth / 2, window.innerHeight * 0.38, 60);
  }

  function closeSecretModal() {
    if (!secretModal) return;
    secretModal.hidden = true;
    document.documentElement.classList.remove('modal-open');
    document.body.classList.remove('modal-open');
  }

  function closeAllModals() {
    if (valentineModal) valentineModal.hidden = true;
    if (secretModal) secretModal.hidden = true;
    document.documentElement.classList.remove('modal-open');
    document.body.classList.remove('modal-open');
  }

  function initModals() {
    document.getElementById('closeValentineModal')?.addEventListener('click', closeValentineModal);
    document.getElementById('prevMemoryBtn')?.addEventListener('click', () => renderMemoryInModal(activeMemoryIndex - 1));
    document.getElementById('nextMemoryBtn')?.addEventListener('click', () => renderMemoryInModal(activeMemoryIndex + 1));
    document.getElementById('saveKeepsakeBtn')?.addEventListener('click', exportKeepsakeCard);

    document.getElementById('closeSecretModal')?.addEventListener('click', closeSecretModal);
    document.getElementById('openSecretLetterBtn')?.addEventListener('click', openSecretModal);
    document.getElementById('secretExploreAlbumBtn')?.addEventListener('click', () => {
      closeSecretModal();
      document.getElementById('memory-gallery')?.scrollIntoView({ behavior: 'smooth' });
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllModals();
      } else if (valentineModal && !valentineModal.hidden) {
        if (e.key === 'ArrowLeft') renderMemoryInModal(activeMemoryIndex - 1);
        if (e.key === 'ArrowRight') renderMemoryInModal(activeMemoryIndex + 1);
      }
    });
  }

  // ------------------------------------------------------------------------
  // 16. Boot Everything
  // ------------------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', () => {
    initMobileNav();
    initGlobalBokehSnow();
    initCustomCursor();
    initRomanticMusic();
    initHeroAndKeyhole3DScroll();
    initLove3DScrollStage();
    init3DTiltAndReveals();
    initGiftDeck();
    initCityGame();
    initGallery();
    initModals();
  });
})();
