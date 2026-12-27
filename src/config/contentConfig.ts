export type SupportedLanguage = "ar" | "en";

export interface VideoCompositionProps {
  language: SupportedLanguage;
  brandName: string;
  handle: string;
  domain: string;
  primaryNeonColor: string;
  secondaryCyanColor: string;
}

export const DEFAULT_VIDEO_PROPS: VideoCompositionProps = {
  language: "ar",
  brandName: "Khaled Tech",
  handle: "khaled.tech",
  domain: "khaled-tech.online",
  primaryNeonColor: "#00FF66",
  secondaryCyanColor: "#00D8FF",
};

export interface LocalizedCopy {
  dir: "rtl" | "ltr";
  intro: {
    word1: string;
    word2: string;
    totalLabel: string;
    subtitleBeforePrice: string;
    stampSub: string;
  };
  spotify: {
    goodHeadline: string;
    track1Before: string;
    track1After: string;
    track2Before: string;
    track2After: string;
  };
  instagram: {
    captionLine1: string;
    captionLine2: string;
    commentsLabel: string;
  };
  sunlitPhone: {
    nowLabel: string;
    notifText: string;
    deskArrowText: string;
    imessagePrefix: string;
  };
  nightClock: {
    line1: string;
    line2: string;
    lufsPrefix: string;
  };
  appleNotes: {
    silentBadge: string;
    title: string;
    line1Body: string;
    line2Body: string;
    line3Body: string;
  };
  stepper: {
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
  };
  breather: {
    part1: string;
    part2Prefix: string;
    part2Highlight: string;
    part2Sub: string;
  };
  replicate: {
    w1: string;
    w2: string;
    center: string;
    bgPhrase: string;
  };
  coldPhone: {
    badgeTitle: string;
    stage1: string;
    stage2: string;
    watchBurst: string;
  };
  whiteReset: {
    line1: string;
    line2: string;
  };
  fireClimax: {
    tweetText: string;
    overlay1: string;
    overlay2: string;
    climaxWord: string;
  };
  outro: {
    nowLabel: string;
    notifBody: string;
    ctaText: string;
  };
}

export const COPY_BY_LANGUAGE: Record<SupportedLanguage, LocalizedCopy> = {
  ar: {
    dir: "rtl",
    intro: {
      word1: "قالوا",
      word2: "تحتاج اشتراكات",
      totalLabel: "المجموع الشهري",
      subtitleBeforePrice: "الفكرة لا تحتاج اشتراكات شهرية ولا حاسوباً بـ",
      stampSub: "مجاناً بالكامل",
    },
    spotify: {
      goodHeadline: "ممتاز.",
      track1Before: "دعهم يدفعون",
      track1After: "شهرياً",
      track2Before: "منظومة",
      track2After: "مجانية بالكامل",
    },
    instagram: {
      captionLine1: "أعد تغليف لعبتك بالكامل",
      captionLine2: "مجانية 100% من هاتفك بدون حاسوب!",
      commentsLabel: "عرض جميع التعليقات (124) • ديسمبر 2026",
    },
    sunlitPhone: {
      nowLabel: "الآن",
      notifText: "السر هنا! يمكنهم تقليد الأدوات",
      deskArrowText: "بصفر دولار",
      imessagePrefix: "لكن لا يمكنهم نسخ عقلك مع",
    },
    nightClock: {
      line1: "صوت استوديو",
      line2: "بلا مايكروفون",
      lufsPrefix: "بمعيار بث",
    },
    appleNotes: {
      silentBadge: "صامت",
      title: "المعادلة الثلاثية",
      line1Body: " — العقل والسكربت بزاوية سينمائية",
      line2Body: " — صوت استوديو نقي بمعيار ",
      line3Body: " — كود ورندر سحابي بدقة ",
    },
    stepper: {
      step1Title: "هوك بصري خاطف",
      step1Desc: "لا يمكنهم تقليد طاقتك وحركة الكاميرا",
      step2Title: "صوت نقي بـ ",
      step2Desc: "لا يمكنهم تزييف قصتك ونبرتك الخاصة",
      step3Title: "مراجعة بصرية ذكية",
      step3Desc: "لا يملكون رؤيتك الإخراجية قبل النشر",
    },
    breather: {
      part1: "الأدوات يمكن نسخها...",
      part2Prefix: "لكن",
      part2Highlight: "المحترفون لا",
      part2Sub: "فحص بصري دقيق قبل النشر مع Gemini",
    },
    replicate: {
      w1: "دعهم",
      w2: "يقلّدون",
      center: "يستنسخون",
      bgPhrase: "دعهم يقلّدون القوالب",
    },
    coldPhone: {
      badgeTitle: "هاتف بارد • رندر سحابي",
      stage1: "وأنت تواصل الابتكار",
      stage2: "دعهم يراقبون",
      watchBurst: "شاهد!",
    },
    whiteReset: {
      line1: "استمر في التقدم",
      line2: "بصفر دولار.",
    },
    fireClimax: {
      tweetText: "قد يقلّدون ميزاتك... لكنهم لن يضاهوا شغفك!",
      overlay1: "لكنهم لن يضاهوا...",
      overlay2: "نار منظومتك!",
      climaxWord: "منظومتك!",
    },
    outro: {
      nowLabel: "الآن",
      notifBody: "المنظومة مجانية بين يديك",
      ctaText: "احفظ الفيديو الآن وابدأ التطبيق",
    },
  },
  en: {
    dir: "ltr",
    intro: {
      word1: "They said",
      word2: "pay $65/mo?",
      totalLabel: "Monthly Total",
      subtitleBeforePrice: "Great ideas never needed paid subscriptions or a",
      stampSub: "100% FREE",
    },
    spotify: {
      goodHeadline: "Good.",
      track1Before: "Let them pay",
      track1After: "every month",
      track2Before: "The",
      track2After: "stack is completely free",
    },
    instagram: {
      captionLine1: "Repackage your entire workflow",
      captionLine2: "100% free from your phone with zero PC!",
      commentsLabel: "View all 124 comments • December 2026",
    },
    sunlitPhone: {
      nowLabel: "now",
      notifText: "Here is the secret! They can copy tools",
      deskArrowText: "Zero Dollars",
      imessagePrefix: "But they can't copy your mind with",
    },
    nightClock: {
      line1: "Studio Voice",
      line2: "Zero Microphone",
      lufsPrefix: "Broadcast standard",
    },
    appleNotes: {
      silentBadge: "SILENT",
      title: "The 3-Part Formula",
      line1Body: " — Cinematic script & direction",
      line2Body: " — Studio voice mastered at ",
      line3Body: " — Cloud motion rendered at ",
    },
    stepper: {
      step1Title: "Kinetic Visual Hook",
      step1Desc: "They can't fake your energy or camera craft",
      step2Title: "Broadcast Audio ",
      step2Desc: "They can't fake your story or signature voice",
      step3Title: "Visual QA Polish",
      step3Desc: "They don't have your director's vision",
    },
    breather: {
      part1: "Tools can be copied...",
      part2Prefix: "But",
      part2Highlight: "brands can't",
      part2Sub: "Frame-by-frame visual QA with Gemini",
    },
    replicate: {
      w1: "Let",
      w2: "them",
      center: "replicate",
      bgPhrase: "Let them replicate templates",
    },
    coldPhone: {
      badgeTitle: "Cold Phone • Cloud Render",
      stage1: "You'll keep innovating",
      stage2: "Let them",
      watchBurst: "WATCH!",
    },
    whiteReset: {
      line1: "You'll keep moving",
      line2: "for zero dollars.",
    },
    fireClimax: {
      tweetText: "They might match your features... never your fire!",
      overlay1: "BUT THEY'LL NEVER MATCH...",
      overlay2: "YOUR SYSTEM!",
      climaxWord: "FIRE!",
    },
    outro: {
      nowLabel: "now",
      notifBody: "The full free system is in your hands",
      ctaText: "Save this video and start building",
    },
  },
};
