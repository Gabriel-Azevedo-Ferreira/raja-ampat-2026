(function () {
  'use strict';
  // TODO(security): GitHub Pages serves over HTTPS; configure frame-ancestors and nosniff headers if moved to custom server.
  const DRIVE_IDS = {
  "videos": {
    "01_FAVORITE_C0226_Lionfish_And_Glassfish_CoralArch_4K_SDR.mp4": "1Y9jVpGo-NBQ6vVZwLtlZIKbPRONcLSB0",
    "02_Dugong_Complete_Story_Aerial_x_Underwater_4K_HDR.mp4": "1ATXvLs4OWFXp8OV-ego6q1oA7uIE41cr",
    "03_Manta_BoatAscent_And_SurfaceCuts_4K_HDR.mp4": "1DX_bxh0nXbuW7DE54NVZoFgEO3dqYxaB",
    "04_Dolphins_Combined_Misool_And_Raja_4K_HDR.mp4": "1a1NTE2gTgfuwSFmfcolTA8YP5KkCqEHg",
    "05_JellyfishLake_Gabriel_Aerial_x_Underwater_4K_HDR.mp4": "1Ud5p8Aq6pv_5Pl2q78Gssarf8Q5Dp-p5",
    "06_Trip_To_The_Heart_Misool_LoveLagoon_4K_HDR.mp4": "10PnRnpJOY0LR_F2Wv_9nJZCySJYdfChF",
    "07_Misool_Scenery_Waterfall_Sunset_And_Rotations_4K_HDR.mp4": "1Dd2oOvomVROtVxZ9icyOc-4qg45F12N2",
    "08b_Friends_Expedition_Story_Montage_V2_4K_HDR.mp4": "1KyZmPQDtKvmAn7dcLEjOIs-IMEvoBWuV",
    "08_Friends_Complete_Expedition_Story_Montage_4K_HDR.mp4": "1qW6SOfJQV3BUFIY1-U5__kWLSt9odnMO",
    "09_WhaleSharks_TritonBay_Approved_Best_4K_SDR.mp4": "1ft_755CHeT23gLbZA2aHeVQeO7CB0i-m",
    "10_SonyA7R2_Macro_And_Reef_Best_Collection_4K_SDR.mp4": "1S2b_xa084-nt1vzlgk2d81faSJ9Hsazf",
    "11_GoPro_Sharks_Turtles_Pipefish_And_Boat_4K_SDR.mp4": "1OVwNCHistVtoD6oPOaHwCVwpOgrWrCO0",
    "12_Canon_NightJungle_Snakes_Memory_1080p_SDR.mp4": "14johYrS_D9-FgNaZFAIyKasWD3SMYDwn",
    "01_Reel_WhaleShark_Vertical_GX011733_best_9x16_SDR.mp4": "1FrvAF4gUdKFYk5d5tbJ4I80bODtNlXyU"
  },
  "photos": {
    "01_FAVORITE_PygmySeahorse_Bargibanti_DSC08767_best.jpg": "1aBpoYAK1D66d75rvwRL7COrUFXIZSHpE",
    "02_WhaleShark_GoldenPilotFish_Halo_DSC08630_best.jpg": "11N0L5ilGx69moedKvHoLhVFvYqNB_fBP",
    "03_WhaleShark_VerticalGulp_Column_DSC08383_best.jpg": "1h-yZH7JgS0vYDBxwxC2M75mmcYbR14_Z",
    "04_WhaleShark_WaterfallVortex_Jaws_DSC08388_best.jpg": "1yAfOhzeZSCfSE3Jz-JYBRWDljQUUoP5E",
    "05_WhaleShark_DiagonalUpward_Lunge_DSC08403_best.jpg": "1ny_5Fx264lhB4dEwiAeJ3wOwVKALs7E5",
    "06_WhaleShark_SurfaceGulp_Sunbeams_DSC08348_bestish.jpg": "1MERoVRkDN7DMxRPR0D6Y5IiBIILmC7d2",
    "07_WhaleShark_BaitfishStream_DSC08352_bestish.jpg": "1LYBg0HU2t1-EF6VbkUr3sAJV0GCZ2Z8H",
    "08_Misool_LoveLagoon_Heart_Viewpoint_DJI_0099.jpg": "1LiFbQLciBM7sUg48cltbSgZ8a216r5X9",
    "09_BoatSelfie_Gabriel_And_Quentin_GOPR1957_best.jpg": "1GdnRzbcopVEzcbt-crIb0Z9tpo9EAxo2",
    "10_BoatRide_Quentin_YellowWrap_GOPR1958_best.jpg": "1m-LBBJNJ6Iqulfi7Sg878ZQfW5OfljX5",
    "11_WalkingShark_Epaulette_Night_IMG_4766.jpg": "1Er9fISblWI-6TIhrI65xAMH0RB8jyXtb",
    "12_TreeSnake_Coiled_IMG_4402.jpg": "1pzdQOuyz0w7Z1othk7etiqQea8bwwCst",
    "13_TreeSnake_Portrait_IMG_4412.jpg": "1cycNgtQitb1WnCbDI_q_POqS9pWddSfb",
    "14_Jungle_Tarantula_IMG_4582.jpg": "1uy3oaNpT71gJQSUnyE73iWo-KvJAB6Zo",
    "15_SmallEyedSnake_01_IMG_4607.jpg": "175p5QxQILe4tNhpolpMWNsi8nZ01NLKO",
    "16_SmallEyedSnake_02_IMG_4610.jpg": "1uO0YjZGJwbrmwgKgUtPsjA7P_gthP62Y",
    "17_SmallEyedSnake_03_IMG_4611.jpg": "1dzgQKiV9EiuA8MsntGYOOXTgYwo6_0PW",
    "18_SmallEyedSnake_04_IMG_4631.jpg": "1cVXcgrzfwrv9CpDxN1R-w4ifKUyamA2W",
    "19_BlackSnake_Night_IMG_4686.jpg": "1vDBGOCYMQNarhhxgxzqLcMQ9mD5C0jRi"
  }
};


  // TODO(security): When serving over HTTP instead of local file://, configure HTTP response headers:
  // Content-Security-Policy: frame-ancestors 'none'; X-Frame-Options: DENY; X-Content-Type-Options: nosniff.

  const INSTA_REELS = [
    {
      title: '01 — Whale Shark Vertical Gulp (9:16 Native Vertical GoPro _best)',
      src: 'videos/01_Reel_WhaleShark_Vertical_GX011733_best_9x16_SDR.mp4',
      meta: '2160x3840 • Original Camera BT.709 • Non-Warping Stabilized',
      desc: 'Native vertical 9:16 GoPro GX011733_best.MP4 — close-up spotted whale shark rising into morning light rays with zero color grading.'
    }
  ];

  const INSTA_VIDEOS = [
    {
      title: '01 — #1 Trip Favorite: Lionfish & Glassfish Coral Arch (C0226_best)',
      src: 'videos/01_FAVORITE_C0226_Lionfish_And_Glassfish_CoralArch_4K_SDR.mp4',
      meta: '3840x2160 • Original Sony A7R2 BT.709 • Untouched Color',
      desc: 'Your favorite video of the trip (SonyA7R2/C0226_best.MP4): gliding into an orange soft-coral archway overflowing with thousands of shimmering glassfish as a Lionfish spreads its pectoral fins.'
    },
    {
      title: '02 — Wild Dugong Complete Story: Boat, Approach, Snorkelers & Underwater (4K HDR)',
      src: 'videos/02_Dugong_Complete_Story_Aerial_x_Underwater_4K_HDR.mp4',
      meta: '3840x2160 • 10-bit HLG HDR • 1.0x Normal-Speed Story Beats',
      desc: 'Full narrative arc without fast-forward artifacts: boat reef search (0161_D), spotting Dugong (0149_D), Gabriel & Quentin approaching (0150_D, 0161_D), close-up overhead with snorkelers (0157_D, 0160_D), stabilized GoPro eye-level underwater (GX011917_best, GX011918_best), golden overhead portrait (0152_D), and boat return smile (0162_D).'
    },
    {
      title: '03 — Manta Ray: Boat Ascent + Aerial & Underwater Cuts (4K HDR)',
      src: 'videos/03_Manta_BoatAscent_And_SurfaceCuts_4K_HDR.mp4',
      meta: '3840x2160 • 10-bit HLG HDR • Smooth Ascent Ramp + 1.0x Action',
      desc: 'Starts right above the dive boat ascending smoothly (DJI_0140_D), followed by 1.0x normal-speed surface Manta glides and underwater Manta passes (GX011761_bestish, C0308_best).'
    },
    {
      title: '04 — Dolphins Combined: Misool Pod & Raja Coast (4K Pure DJI HLG)',
      src: 'videos/04_Dolphins_Combined_Misool_And_Raja_4K_HDR.mp4',
      meta: '3840x2160 • 10-bit HLG HDR • 1.0x Normal Action Speed',
      desc: 'Combines Nov 27 breaching Misool dolphin pod (0086_D, 0087_D, 0090_D) with Dec 3 coastal dolphins (0187_D) in untouched 10-bit HLG.'
    },
    {
      title: '05 — Hidden Jellyfish Lake: Gabriel Aerial x Underwater (4K HDR)',
      src: 'videos/05_JellyfishLake_Gabriel_Aerial_x_Underwater_4K_HDR.mp4',
      meta: '3840x2160 • 10-bit HLG HDR • DJI 0137_D + GoPro _best',
      desc: 'Features Gabriel floating peacefully among thousands of golden stingless jellyfish from above (DJI_0137_D), underwater GoPro _best jellyfish clips (GX011857_best, GX011856_best, GX011858_best, GX011877_best), and smooth crater ascent.'
    },
    {
      title: '06 — Trip to the Heart: Karawapop Love Lagoon (4K Pure DJI HLG)',
      src: 'videos/06_Trip_To_The_Heart_Misool_LoveLagoon_4K_HDR.mp4',
      meta: '3840x2160 • 10-bit HLG HDR • Smooth Cubic Speed Ramps',
      desc: 'Speedboat channel approach & jetty reveal (0097_D) into the iconic Heart-shaped Love Lagoon orbit and mountain viewpoint group wave (0107_D).'
    },
    {
      title: '07 — Misool Scenery, Ocean Waterfall, 90° Boat, Sunset & Rotations (4K HDR)',
      src: 'videos/07_Misool_Scenery_Waterfall_Sunset_And_Rotations_4K_HDR.mp4',
      meta: '3840x2160 • 10-bit HLG HDR • Gradual Hermite Ramps + 1.0x Transitions',
      desc: 'Mommon Ocean Waterfall (0015_D), Misool first amazing scenery (0001_D, 0013_D, 0014_D, 0042_D, 0048_D, 0050_D), 90° small boat & reef pinnacles (0128_D), daytime boat rotation (0031_D), amazing sunset (0088_D), and twilight/night boat rotation (0090_D).'
    },
    {
      title: '09 — Triton Bay Whale Sharks: Approved GoPro _best (4K SDR)',
      src: 'videos/09_WhaleSharks_TritonBay_Approved_Best_4K_SDR.mp4',
      meta: '3840x2160 • Original GoPro BT.709 • Non-Warping Stabilized',
      desc: 'Strictly built from your approved widescreen whale shark clips: GX011657_edited_best.MP4 (Nov 16) & GX011738_best.MP4 (Nov 21).'
    },
    {
      title: '10 — Sony A7R2 Underwater _best / _bestish Collection (4K SDR)',
      src: 'videos/10_SonyA7R2_Macro_And_Reef_Best_Collection_4K_SDR.mp4',
      meta: '3840x2160 • Original Sony A7R2 BT.709 • Untouched Color',
      desc: 'Bargibant Pygmy Seahorse (C0253_best, C0258_bestish), Peacock Mantis Shrimp (C0176_best), Yellow Frogfish (C0080_best), Cuttlefish (C0074_best, C0069_best, C0089_best), Flatworm (C0107_best), Blenny (C0283_best), Yellow Snappers (C0198_best), Silversides (C0316_best), Batfish (C0330_bestish) & C0226_best.'
    }
  ];

  const INSTA_PHOTOS = [
    { id: '01_FAVORITE_PygmySeahorse_Bargibanti_DSC08767_best.jpg', srcRaw: 'SonyA7R2/DSC08767_best.ARW', desc: '#1 Favorite Photo of the Trip — Bargibant Pygmy Seahorse (Gabriel Darktable edit)' },
    { id: '02_WhaleShark_GoldenPilotFish_Halo_DSC08630_best.jpg', srcRaw: 'SonyA7R2/DSC08630_best.ARW', desc: 'Head-on Triton Bay whale shark framed by golden pilot fish (Gabriel Darktable edit)' },
    { id: '03_WhaleShark_VerticalGulp_Column_DSC08383_best.jpg', srcRaw: 'SonyA7R2/DSC08383_best.ARW', desc: 'Vertical filter-feeding whale shark column (Gabriel Darktable edit)' },
    { id: '04_WhaleShark_WaterfallVortex_Jaws_DSC08388_best.jpg', srcRaw: 'SonyA7R2/DSC08388_best.ARW', desc: 'Surface water & baitfish cascading into open jaws (Gabriel Darktable edit)' },
    { id: '05_WhaleShark_DiagonalUpward_Lunge_DSC08403_best.jpg', srcRaw: 'SonyA7R2/DSC08403_best.ARW', desc: 'Dynamic diagonal upward whale shark lunge (Gabriel Darktable edit)' },
    { id: '06_WhaleShark_SurfaceGulp_Sunbeams_DSC08348_bestish.jpg', srcRaw: 'SonyA7R2/DSC08348_bestish.ARW', desc: 'Surface gulp & morning cyan sunbeams (Gabriel Darktable edit)' },
    { id: '07_WhaleShark_BaitfishStream_DSC08352_bestish.jpg', srcRaw: 'SonyA7R2/DSC08352_bestish.ARW', desc: 'Baitfish streaming directly into whale shark mouth (Gabriel Darktable edit)' }
  ];

  const FRIENDS_ONLY_VIDEOS = [
    {
      title: '08b — Friends Expedition Story Montage V2 (Director\'s Cut — 4K HDR)',
      src: 'videos/08b_Friends_Expedition_Story_Montage_V2_4K_HDR.mp4',
      meta: '3840x2160 • 10-bit HLG HDR • Updated Boat 360s, Scenery, Diving & Snappy Ramps',
      desc: 'Updated cut: 2.5s normal-speed wave into 90° top-down climb, daytime + full-moon night boat 360 orbits, waterfall, paddleboard joke, fast Misool ridge reveals, diving opener & water entry, Sony macro/reef sequence (including cropped/highlight-tamed Peacock Mantis Shrimp), 0090_D dolphin pod, Heart, Jellyfish Lake, Manta, Dugong & snappy bungalow drone-away finales.'
    },
    {
      title: '08 — Friends Complete Expedition Story Montage V1 (Original Backup — 4K HDR)',
      src: 'videos/08_Friends_Complete_Expedition_Story_Montage_4K_HDR.mp4',
      meta: '3840x2160 • 10-bit HLG HDR • Personal Story Arc',
      desc: 'Waving Hi on top deck (0028_D), boat orbit (0031_D), backward-roll water entries (0005_D & 0065_D), going to Mommon waterfall (0015_D), chilling on the couch (0036_D), sunset & night rotation (0088_D, 0090_D), paddleboard massage joke focused on Gabriel (0055_D), C0226_best reef arch, dolphins, Love Lagoon Heart, 90° boat, Gabriel in Jellyfish Lake (0137_D), Manta, Dugong + boat smile (0162_D), and beach bungalow hammocks finale (0170_D, 0173_D, 0184_D).'
    },
    {
      title: '11 — GoPro _best / _bestish: Sharks, Turtles, Ghost Pipefish, Canopy & Boat (4K SDR)',
      src: 'videos/11_GoPro_Sharks_Turtles_Pipefish_And_Boat_4K_SDR.mp4',
      meta: '3840x2160 • Original GoPro BT.709 • Non-Warping Stabilized',
      desc: 'Wobbegong shark (GX011686_bestish), Yellow snappers (GX011822_best), Grey reef shark (GX011835_best), Over-under blacktip shark (GX011908_best), Sea turtles (GX011914_best, GX011932_best), Jetty jack school (GX011948_bestish), Ghost pipefish (GX011968_best), Canopy spotting scope (GX011894_bestish) & Speedboat selfie (GX011899_bestish).'
    },
    {
      title: '12 — Night Jungle Herping: Small-Eyed Snake & Black Snake (Canon Memory SDR)',
      src: 'videos/12_Canon_NightJungle_Snakes_Memory_1080p_SDR.mp4',
      meta: '1920x1080 • Original Canon BT.709 • Trimmed Best Torchlight Moments',
      desc: 'Papuan small-eyed snake (MVI_4627, MVI_4639) and iridescent black snake climbing a sapling (MVI_4669).'
    }
  ];

  const FRIENDS_EXTRA_PHOTOS = [
    { id: '08_Misool_LoveLagoon_Heart_Viewpoint_DJI_0099.jpg', srcRaw: 'DJI_mini_5_pro/DJI_20261127154525_0099_D.JPG', desc: 'Group viewpoint overlooking Heart-shaped Karawapop Love Lagoon (original DJI JPEG)' },
    { id: '09_BoatSelfie_Gabriel_And_Quentin_GOPR1957_best.jpg', srcRaw: 'Go Pro/GOPR1957_best.JPG', desc: 'Gabriel speedboat selfie with Quentin in yellow sun-wrap behind (original GoPro JPEG)' },
    { id: '10_BoatRide_Quentin_YellowWrap_GOPR1958_best.jpg', srcRaw: 'Go Pro/GOPR1958_best.JPG', desc: 'Quentin in yellow sun-wrap crossing Raja Ampat (original GoPro JPEG)' },
    { id: '11_WalkingShark_Epaulette_Night_IMG_4766.jpg', srcRaw: '100CANON/IMG_4766.CR3', desc: 'Endemic Raja Ampat Epaulette Walking Shark at night (unedited Canon RAW)' },
    { id: '12_TreeSnake_Coiled_IMG_4402.jpg', srcRaw: '100CANON/IMG_4402.CR3', desc: 'Brown Tree Snake in defensive S-coil (unedited Canon RAW)' },
    { id: '13_TreeSnake_Portrait_IMG_4412.jpg', srcRaw: '100CANON/IMG_4412.CR3', desc: 'Brown Tree Snake head portrait (unedited Canon RAW)' },
    { id: '14_Jungle_Tarantula_IMG_4582.jpg', srcRaw: '100CANON/IMG_4582.CR3', desc: 'Rainforest Tarantula on night walk (unedited Canon RAW)' },
    { id: '15_SmallEyedSnake_01_IMG_4607.jpg', srcRaw: '100CANON/IMG_4607.CR3', desc: 'Small-Eyed Snake on forest leaf litter (unedited Canon RAW)' },
    { id: '16_SmallEyedSnake_02_IMG_4610.jpg', srcRaw: '100CANON/IMG_4610.CR3', desc: 'Small-Eyed Snake night walk (unedited Canon RAW)' },
    { id: '17_SmallEyedSnake_03_IMG_4611.jpg', srcRaw: '100CANON/IMG_4611.CR3', desc: 'Small-Eyed Snake close-up (unedited Canon RAW)' },
    { id: '18_SmallEyedSnake_04_IMG_4631.jpg', srcRaw: '100CANON/IMG_4631.CR3', desc: 'Small-Eyed Snake full posture (unedited Canon RAW)' },
    { id: '19_BlackSnake_Night_IMG_4686.jpg', srcRaw: '100CANON/IMG_4686.CR3', desc: 'Iridescent Black Snake at night (unedited Canon RAW)' }
  ];

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  const lightbox = document.getElementById('lightbox');
  const lightboxStage = document.getElementById('lightbox-stage');
  const lightboxCaption = document.getElementById('lightbox-caption');
  document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (ev) {
    if (ev.target === lightbox) closeLightbox();
  });

  function openLightbox(imgSrc, captionText) {
    lightboxStage.replaceChildren();
    const img = document.createElement('img');
    img.setAttribute('src', imgSrc);
    img.setAttribute('alt', captionText);
    lightboxStage.appendChild(img);
    lightboxCaption.textContent = captionText;
    lightbox.classList.remove('hidden');
  }

  function closeLightbox() {
    lightbox.classList.add('hidden');
    lightboxStage.replaceChildren();
  }

  function buildVideoCard(v, is9x16) {
    const fname = v.src.split('/').pop();
    const fid = DRIVE_IDS.videos[fname];
    const card = el('article', 'card');
    const frame = document.createElement('iframe');
    frame.className = 'card-media drive-iframe ' + (is9x16 ? 'video-9x16' : 'video-16x9');
    frame.setAttribute('src', 'https://drive.google.com/file/d/' + encodeURIComponent(fid) + '/preview');
    frame.setAttribute('allow', 'autoplay; fullscreen');
    frame.setAttribute('loading', 'lazy');
    frame.setAttribute('title', v.title);
    card.appendChild(frame);

    const body = el('div', 'card-body');
    body.appendChild(el('h3', 'card-title', v.title));
    body.appendChild(el('div', 'card-meta', v.meta));
    body.appendChild(el('p', 'card-desc', v.desc));

    const actions = el('div', 'drive-actions');
    const openLink = el('a', 'drive-link', 'Watch in Drive');
    openLink.setAttribute('href', 'https://drive.google.com/file/d/' + encodeURIComponent(fid) + '/view');
    openLink.setAttribute('target', '_blank');
    openLink.setAttribute('rel', 'noopener noreferrer');
    actions.appendChild(openLink);

    const dlLink = el('a', 'drive-link', 'Download Full 4K / HDR');
    dlLink.setAttribute('href', 'https://drive.google.com/uc?export=download&id=' + encodeURIComponent(fid));
    dlLink.setAttribute('target', '_blank');
    dlLink.setAttribute('rel', 'noopener noreferrer');
    actions.appendChild(dlLink);

    body.appendChild(actions);
    card.appendChild(body);
    return card;
  }

  function buildPhotoCard(folder, item) {
    const fullSrc = 'photos/' + item.id;
    const fid = DRIVE_IDS.photos[item.id];
    const card = el('article', 'card');
    const img = document.createElement('img');
    img.className = 'card-media photo-thumb';
    img.setAttribute('src', fullSrc);
    img.setAttribute('loading', 'lazy');
    img.setAttribute('alt', item.desc);
    img.addEventListener('click', function () {
      openLightbox(fullSrc, item.id + ' (Source: ' + item.srcRaw + ') — ' + item.desc);
    });
    card.appendChild(img);

    const body = el('div', 'card-body');
    body.appendChild(el('h3', 'card-title', item.id));
    body.appendChild(el('div', 'card-meta', 'Source: ' + item.srcRaw));
    body.appendChild(el('p', 'card-desc', item.desc));

    if (fid) {
      const actions = el('div', 'drive-actions');
      const dlLink = el('a', 'drive-link', 'Download Full-Res Original (Drive)');
      dlLink.setAttribute('href', 'https://drive.google.com/uc?export=download&id=' + encodeURIComponent(fid));
      dlLink.setAttribute('target', '_blank');
      dlLink.setAttribute('rel', 'noopener noreferrer');
      actions.appendChild(dlLink);
      body.appendChild(actions);
    }

    card.appendChild(body);
    return card;
  }

  function renderInstagramTab(root) {
    root.appendChild(el('h2', 'section-heading', '4K Portfolio Videos for @big_ocean_love (Original Colors • Story Cuts & Smooth Speed Ramps)'));
    root.appendChild(el('p', 'section-sub', 'Zero color grading applied: DJI & mixed aerial/underwater stories are encoded in native 10-bit HEVC HLG HDR (BT.2020 / arib-std-b67 / hvc1); standalone underwater films preserve untouched camera BT.709 colors.'));
    const vidGrid = el('div', 'grid-videos');
    INSTA_VIDEOS.forEach(function (v) { vidGrid.appendChild(buildVideoCard(v, false)); });
    root.appendChild(vidGrid);

    root.appendChild(el('h2', 'section-heading', 'Vertical 9:16 Reel (Untouched Camera Color)'));
    const reelsGrid = el('div', 'grid-reels');
    INSTA_REELS.forEach(function (r) { reelsGrid.appendChild(buildVideoCard(r, true)); });
    root.appendChild(reelsGrid);

    root.appendChild(el('h2', 'section-heading', 'Unedited Full-Resolution Portfolio Photos (Sony A7R2 _best / _bestish)'));
    root.appendChild(el('p', 'section-sub', 'Converted directly via Apple camera-standard RAW with zero custom color edits, led by your #1 favorite photo DSC08767_best.ARW. Click any photo to inspect full-screen.'));
    const pGrid = el('div', 'grid-photos');
    INSTA_PHOTOS.forEach(function (p) {
      pGrid.appendChild(buildPhotoCard('photos', p));
    });
    root.appendChild(pGrid);
  }

  function renderFriendsTab(root) {
    root.appendChild(el('h2', 'section-heading', 'Featured Personal Expedition Story Montage ("How Was The Trip?" — 4K HDR)'));
    root.appendChild(el('p', 'section-sub', 'Director\'s Cut V2 (08b): 2.5s normal-speed wave into 90° top-down climb (0028_D_best), daytime + full-moon night boat 360 orbits, waterfall, paddleboard joke, Misool ridge reveals, diving opener & 0065_D water entry, Sony macro/reef sequence (including cropped/highlight-tamed Mantis Shrimp), 0090_D dolphin pod (1:58–2:17), Heart, Jellyfish Lake, Manta, Dugong & snappy bungalow drone-aways. (Original V1 backup 08 is preserved below.)'));

    const feat = el('section', 'feature-film');
    const masterFid = DRIVE_IDS.videos[FRIENDS_ONLY_VIDEOS[0].src.split('/').pop()];
    const masterFrame = document.createElement('iframe');
    masterFrame.className = 'drive-iframe video-16x9';
    masterFrame.setAttribute('src', 'https://drive.google.com/file/d/' + encodeURIComponent(masterFid) + '/preview');
    masterFrame.setAttribute('allow', 'autoplay; fullscreen');
    masterFrame.setAttribute('title', FRIENDS_ONLY_VIDEOS[0].title);
    feat.appendChild(masterFrame);
    const mActions = el('div', 'drive-actions');
    const mDl = el('a', 'drive-link', 'Download Master 6m02s 4K HDR Film V2 (1.1 GB)');
    mDl.setAttribute('href', 'https://drive.google.com/uc?export=download&id=' + encodeURIComponent(masterFid));
    mDl.setAttribute('target', '_blank');
    mDl.setAttribute('rel', 'noopener noreferrer');
    mActions.appendChild(mDl);
    feat.appendChild(mActions);
    root.appendChild(feat);

    root.appendChild(el('h2', 'section-heading', 'All Scenario, Wildlife & Night-Jungle Memory Videos'));
    const chapGrid = el('div', 'grid-videos');
    const allChapters = INSTA_VIDEOS.map(function (v) {
      return {
        title: v.title,
        src: v.src.replace('videos/', 'videos/'),
        meta: v.meta,
        desc: v.desc
      };
    }).concat(FRIENDS_ONLY_VIDEOS.slice(1));
    allChapters.forEach(function (c) { chapGrid.appendChild(buildVideoCard(c, false)); });
    root.appendChild(chapGrid);

    root.appendChild(el('h2', 'section-heading', 'All 19 Unedited Trip & Jungle Memory Photos (Including Walking Shark, Snakes, Tarantula & Boat Selfies)'));
    const fpGrid = el('div', 'grid-photos');
    INSTA_PHOTOS.concat(FRIENDS_EXTRA_PHOTOS).forEach(function (p) {
      fpGrid.appendChild(buildPhotoCard('photos', p));
    });
    root.appendChild(fpGrid);
  }


  // === TAB 3: PEOPLE FINDER (QUENTIN & GABRIEL) ===
  let peopleActivePerson = 'all';
  let peopleActiveType = 'all';
  let toastTimer = null;

  function showToast(msg) {
    const toastEl = document.getElementById('toast');
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.add('hidden');
    }, 2400);
  }

  function copyPlainText(txt, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () {
        showToast(label);
      }).catch(function () {
        showToast('Open the file paths drawer below to select & copy');
      });
    } else {
      showToast('Open the file paths drawer below to select & copy');
    }
  }

  function toLocalFileUrl(absPath) {
    return 'file://' + absPath.split('/').map(encodeURIComponent).join('/');
  }

  function resolvePeopleThumbSrc(item) {
    if (item.thumbDataUrl) return item.thumbDataUrl;
    return ('') + item.thumbRel;
  }

  function openPeoplePreview(item) {
    const isLocalFileProto = window.location.protocol === 'file:';
    const thumbSrc = resolvePeopleThumbSrc(item);
    lightboxStage.replaceChildren();

    if (isLocalFileProto && item.isVideo) {
      const vid = document.createElement('video');
      const srcUrl = toLocalFileUrl(item.full) + (item.thumbSec ? '#t=' + Math.max(0, item.thumbSec - 0.5).toFixed(1) : '');
      vid.setAttribute('src', srcUrl);
      vid.setAttribute('controls', '');
      vid.setAttribute('autoplay', '');
      vid.setAttribute('playsinline', '');
      lightboxStage.appendChild(vid);
    } else {
      const img = document.createElement('img');
      const isRaw = /\.(arw|cr3|dng)$/i.test(item.name);
      img.setAttribute('src', (!isLocalFileProto || isRaw) ? thumbSrc : toLocalFileUrl(item.full));
      img.setAttribute('alt', item.note);
      lightboxStage.appendChild(img);
    }

    const timeNote = item.isVideo && item.thumbSec != null ? ' (appears @ ' + Number(item.thumbSec).toFixed(1) + 's)' : '';
    lightboxCaption.textContent = item.full + timeNote + ' — ' + item.note;
    lightbox.classList.remove('hidden');
  }

  function renderPeopleTab(root) {
    const pData = Array.isArray(window.PEOPLE_INDEX_DATA) ? window.PEOPLE_INDEX_DATA : [];
    root.appendChild(el('h2', 'section-heading', 'Quentin & Gabriel — Photos & Videos Finder (' + pData.length + ' Verified Files)'));
    root.appendChild(el('p', 'section-sub', 'Matched across all 736 expedition files using Quentin\'s blue/green (cyan/teal) fins & outfits (IMG_4485, IMG_4518, IMG_4658) and Gabriel\'s orange fins & outfits (DJI_0074_D). Filter by person or media type and copy all matching file paths in one click.'));

    const qCount = pData.filter(function (x) { return x.who.indexOf('quentin') !== -1; }).length;
    const gCount = pData.filter(function (x) { return x.who.indexOf('gabriel') !== -1; }).length;
    const bCount = pData.filter(function (x) { return x.who.indexOf('quentin') !== -1 && x.who.indexOf('gabriel') !== -1; }).length;

    const controlsRow = el('div', 'people-controls-row');
    const personGroup = el('div', 'people-filter-group');
    const typeGroup = el('div', 'people-filter-group');
    const copyAllBtn = el('button', 'people-action-btn', 'Copy Visible File Paths');
    copyAllBtn.setAttribute('type', 'button');

    const statsBar = el('div', 'people-stats-bar');
    const drawer = el('details', 'people-paths-drawer');
    drawer.setAttribute('open', '');
    const drawerSummary = el('summary');
    const pathsPre = el('pre', 'people-paths-pre');
    drawer.appendChild(drawerSummary);
    drawer.appendChild(pathsPre);

    const grid = el('div', 'people-grid');

    function getFilteredPeople() {
      return pData.filter(function (item) {
        const hasG = item.who.indexOf('gabriel') !== -1;
        const hasQ = item.who.indexOf('quentin') !== -1;
        if (peopleActivePerson === 'quentin' && !hasQ) return false;
        if (peopleActivePerson === 'gabriel' && !hasG) return false;
        if (peopleActivePerson === 'both' && !(hasG && hasQ)) return false;
        if (peopleActiveType === 'video' && !item.isVideo) return false;
        if (peopleActiveType === 'photo' && !item.isPhoto) return false;
        return true;
      });
    }

    function updateCards() {
      Array.from(personGroup.children).forEach(function (b) {
        b.classList.toggle('active', b.dataset.val === peopleActivePerson);
      });
      Array.from(typeGroup.children).forEach(function (b) {
        b.classList.toggle('active', b.dataset.val === peopleActiveType);
      });

      const list = getFilteredPeople();
      const vCnt = list.filter(function (x) { return x.isVideo; }).length;
      const pCnt = list.filter(function (x) { return x.isPhoto; }).length;

      statsBar.textContent = 'Showing ' + list.length + ' files (' + vCnt + ' videos, ' + pCnt + ' photos)';
      drawerSummary.textContent = 'Plain-Text Source File Paths for Current Filter (' + list.length + ' paths — click to collapse/expand)';
      pathsPre.textContent = list.map(function (x) { return x.full; }).join('\n');

      grid.replaceChildren();
      list.forEach(function (item) {
        const card = el('article', 'card');
        const thumbWrap = el('div', 'people-thumb-wrap');
        const img = document.createElement('img');
        img.className = 'people-thumb-img';
        img.setAttribute('src', resolvePeopleThumbSrc(item));
        img.setAttribute('loading', 'lazy');
        img.setAttribute('alt', item.name);
        thumbWrap.appendChild(img);

        const badgeTxt = item.isVideo
          ? 'VIDEO' + (item.duration ? ' • ' + Number(item.duration).toFixed(0) + 's' : '') + (item.thumbSec != null ? ' @ ' + Number(item.thumbSec).toFixed(1) + 's' : '')
          : 'PHOTO';
        thumbWrap.appendChild(el('span', 'people-media-badge', badgeTxt));

        const pills = el('div', 'people-pills-overlay');
        if (item.who.indexOf('quentin') !== -1) {
          pills.appendChild(el('span', 'people-pill people-pill-quentin', 'Quentin (Blue/Green Fins)'));
        }
        if (item.who.indexOf('gabriel') !== -1) {
          pills.appendChild(el('span', 'people-pill people-pill-gabriel', 'Gabriel (Orange Fins)'));
        }
        thumbWrap.appendChild(pills);
        thumbWrap.addEventListener('click', function () { openPeoplePreview(item); });
        card.appendChild(thumbWrap);

        const body = el('div', 'card-body');
        body.appendChild(el('h3', 'card-title', item.rel));
        const dateStr = item.correctedIso ? item.correctedIso.slice(0, 16).replace('T', ' ') + ' • ' : '';
        body.appendChild(el('div', 'card-meta', dateStr + item.camera));
        body.appendChild(el('p', 'card-desc', item.note));

        const pathRow = el('div', 'people-path-row');
        const code = el('code', 'people-path-code', item.full);
        code.setAttribute('title', item.full);
        pathRow.appendChild(code);

        const copyBtn = el('button', 'people-mini-btn', 'Copy');
        copyBtn.setAttribute('type', 'button');
        copyBtn.addEventListener('click', function () {
          copyPlainText(item.full, 'Copied path: ' + item.name);
        });
        pathRow.appendChild(copyBtn);
        body.appendChild(pathRow);

        card.appendChild(body);
        grid.appendChild(card);
      });
    }

    [
      { val: 'all', label: 'All People (' + pData.length + ')' },
      { val: 'quentin', label: 'Quentin — Blue/Green Fins (' + qCount + ')' },
      { val: 'gabriel', label: 'Gabriel — Orange Fins (' + gCount + ')' },
      { val: 'both', label: 'Both Together (' + bCount + ')' }
    ].forEach(function (opt) {
      const b = el('button', 'people-filter-btn', opt.label);
      b.setAttribute('type', 'button');
      b.dataset.val = opt.val;
      b.addEventListener('click', function () {
        peopleActivePerson = opt.val;
        updateCards();
      });
      personGroup.appendChild(b);
    });

    [
      { val: 'all', label: 'Photos + Videos' },
      { val: 'video', label: 'Videos Only' },
      { val: 'photo', label: 'Photos Only' }
    ].forEach(function (opt) {
      const b = el('button', 'people-filter-btn', opt.label);
      b.setAttribute('type', 'button');
      b.dataset.val = opt.val;
      b.addEventListener('click', function () {
        peopleActiveType = opt.val;
        updateCards();
      });
      typeGroup.appendChild(b);
    });

    copyAllBtn.addEventListener('click', function () {
      const list = getFilteredPeople();
      copyPlainText(list.map(function (x) { return x.full; }).join('\n'), 'Copied ' + list.length + ' file paths to clipboard');
    });

    controlsRow.appendChild(personGroup);
    controlsRow.appendChild(typeGroup);
    controlsRow.appendChild(copyAllBtn);
    root.appendChild(controlsRow);
    root.appendChild(statsBar);
    root.appendChild(drawer);
    root.appendChild(grid);

    updateCards();
  }

  const TABS = [
    { id: 'insta', label: '1. @big_ocean_love Portfolio (V1)', render: renderInstagramTab },
    { id: 'friends', label: '2. Friends & Memories Showcase (V1)', render: renderFriendsTab },
    { id: 'people', label: '3. People: Quentin & Gabriel (139)', render: renderPeopleTab }
  ];

  const nav = document.getElementById('nav-tabs');
  const appRoot = document.getElementById('app-root');

  function activateTab(tabId) {
    appRoot.replaceChildren();
    Array.from(nav.children).forEach(function (btn) {
      btn.classList.toggle('active', btn.dataset.tab === tabId);
    });
    const found = TABS.find(function (t) { return t.id === tabId; }) || TABS[0];
    found.render(appRoot);
  }

  TABS.forEach(function (t) {
    const btn = el('button', 'tab-btn', t.label);
    btn.setAttribute('type', 'button');
    btn.dataset.tab = t.id;
    btn.addEventListener('click', function () { activateTab(t.id); });
    nav.appendChild(btn);
  });

  activateTab('insta');
})();
