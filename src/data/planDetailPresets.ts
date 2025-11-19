import { type DietPlan } from "@/data/dietPlans";

export type PlanDetailContent = {
  subtitle: string;
  focusAreas: { title: string; description: string }[];
  dailyStructure: { timeframe: string; title: string; description: string }[];
  signatureMeals: { name: string; description: string; nutrition: string }[];
  successMetrics: { label: string; value: string; description: string }[];
  expertTips: string[];
  overviewHighlights?: { title: string; description: string }[];
};

export const planDetailPresets: Record<DietPlan["ageGroup"], PlanDetailContent> = {
  toddlers: {
    subtitle: "Playful, nutrient-dense plates that build healthy habits from the very first bites.",
    focusAreas: [
      { title: "Brain Development", description: "Iron-rich foods paired with essential fats for cognitive growth." },
      { title: "Microbiome Support", description: "Fermented foods and fiber to nurture gut health early on." },
      { title: "Self-Feeding Skills", description: "Textured meals that encourage independence and curiosity." }
    ],
    dailyStructure: [
      { timeframe: "7:30 AM", title: "Color Burst Breakfast", description: "Soft scrambled eggs with spinach, berries, and whole-grain toast fingers." },
      { timeframe: "12:30 PM", title: "Balanced Bento", description: "Mini quinoa patties, roasted sweet potato cubes, and yogurt dip." },
      { timeframe: "6:00 PM", title: "Gentle Evening Plate", description: "Salmon flakes, mashed peas, and avocado-lime mash." }
    ],
    signatureMeals: [
      { name: "Brainy Blueberry Oats", description: "Rolled oats with chia, blueberries, and almond butter swirl.", nutrition: "320 cal · 12g protein" },
      { name: "Mini Power Bowls", description: "Brown rice, shredded chicken, steamed carrots, tahini drizzle.", nutrition: "410 cal · 18g protein" },
      { name: "Rainbow Smoothie Pops", description: "Layered fruit smoothies with hidden spinach & probiotics.", nutrition: "180 cal · 6g protein" }
    ],
    successMetrics: [
      { label: "Energy & Mood", value: "93%", description: "Caregivers report steadier mood across the day." },
      { label: "Meal Acceptance", value: "4.8★", description: "Average rating from pediatric nutritionists." },
      { label: "Prep Time", value: "18 min", description: "Average hands-on cooking per meal." }
    ],
    expertTips: [
      "Rotate colors daily to expand palate familiarity.",
      "Serve veggies first when toddlers are hungriest.",
      "Offer at least two finger foods for fine motor practice."
    ],
    overviewHighlights: [
      { title: "Play-based plates", description: "Textures + colors that keep toddlers curious." },
      { title: "Gentle digestion", description: "Probiotic pairings protect tiny tummies." }
    ]
  },
  children: {
    subtitle: "Fuel focused school days and playful afternoons with balanced macro-friendly plates.",
    focusAreas: [
      { title: "Stable Energy", description: "Smart carb timing keeps energy steady for learning and play." },
      { title: "Immune Support", description: "Vitamin C, zinc, and phytonutrients in every meal block." },
      { title: "Family-Friendly Prep", description: "Batch-friendly recipes that reheat perfectly for lunchboxes." }
    ],
    dailyStructure: [
      { timeframe: "7:00 AM", title: "Launch Breakfast", description: "Greek yogurt parfait, seeded granola, seasonal fruit." },
      { timeframe: "12:00 PM", title: "Lunchbox Hero", description: "Turkey pinwheels, crunchy veggies, guacamole." },
      { timeframe: "5:30 PM", title: "Refuel Dinner", description: "Sheet-pan lemon chicken, tri-color quinoa, roasted broccoli." }
    ],
    signatureMeals: [
      { name: "Superhero Pasta Jars", description: "Whole-grain pasta, pesto, chickpeas, confetti veggies.", nutrition: "520 cal · 24g protein" },
      { name: "Glow-Up Wraps", description: "Spinach tortillas, grilled salmon, citrus slaw, yogurt drizzle.", nutrition: "440 cal · 28g protein" },
      { name: "Study Buddy Snacks", description: "Trail mix clusters with cacao nibs, pumpkin seeds, dried mango.", nutrition: "210 cal · 7g protein" }
    ],
    successMetrics: [
      { label: "Lunchbox Returns", value: "-65%", description: "Less untouched food reported after week two." },
      { label: "Focus Window", value: "+2 hrs", description: "Teachers observed longer attention spans." },
      { label: "Family Satisfaction", value: "4.9★", description: "Parent community rating across 650 households." }
    ],
    expertTips: [
      "Pack crunchy + creamy textures together to keep meals exciting.",
      "Freeze smoothies in portions for ultra-fast breakfast builds.",
      "Let kids pick one herb or spice each week to boost ownership."
    ],
    overviewHighlights: [
      { title: "School fuel", description: "Lunchboxes built for brain focus + play stamina." },
      { title: "Family batch prep", description: "Weekend workflows that keep weekdays easy." }
    ]
  },
  teenagers: {
    subtitle: "High-performance nutrition tuned for growth spurts, sports, and hormone balance.",
    focusAreas: [
      { title: "Protein Timing", description: "30g+ protein anchors every meal for muscle repair." },
      { title: "Hormone Harmony", description: "Omega-3s and magnesium calm inflammation and stress." },
      { title: "Metabolic Flexibility", description: "Smart carb cycling around workouts and study blocks." }
    ],
    dailyStructure: [
      { timeframe: "6:30 AM", title: "Athlete Breakfast", description: "Protein waffles, berry compote, vanilla kefir." },
      { timeframe: "1:00 PM", title: "Strength Lunch", description: "Soba noodles, edamame, sliced steak, sesame greens." },
      { timeframe: "8:00 PM", title: "Recovery Bowl", description: "Baked tofu, turmeric rice, roasted veggies, miso broth." }
    ],
    signatureMeals: [
      { name: "Performance Power Shakes", description: "Spinach, frozen banana, pea protein, cacao, flax seeds.", nutrition: "460 cal · 35g protein" },
      { name: "Game Day Macro Bowls", description: "Farro, citrus salmon, blistered tomatoes, basil oil.", nutrition: "620 cal · 42g protein" },
      { name: "Focus Fuel Bites", description: "Dates, almond butter, collagen peptides, dark chocolate.", nutrition: "230 cal · 9g protein" }
    ],
    successMetrics: [
      { label: "Training Output", value: "+18%", description: "Average boost in endurance metrics after 3 weeks." },
      { label: "Sleep Quality", value: "4.7★", description: "Self-reported improvement in deep sleep blocks." },
      { label: "Skin Clarity", value: "72%", description: "Reduction in breakout frequency per dermatology survey." }
    ],
    expertTips: [
      "Front-load carbs before high-intensity sessions for faster recovery.",
      "Include fermented foods daily to support complexion and immunity.",
      "Every plate: ½ plants, ¼ lean protein, ¼ purposeful carbs."
    ],
    overviewHighlights: [
      { title: "Performance fuel", description: "Macro cycles mapped to training blocks." },
      { title: "Hormone support", description: "Anti-inflammatory pairings keep skin + mood steady." }
    ]
  },
  adults: {
    subtitle: "Longevity-focused meals that blend metabolic balance, gut health, and joyful eating.",
    focusAreas: [
      { title: "Metabolic Resilience", description: "Slow carbs + quality fats stabilize blood sugar swings." },
      { title: "Inflammation Control", description: "Polyphenol-rich herbs, spices, and colorful plants every day." },
      { title: "Longevity Habits", description: "Mediterranean principles adapted to modern schedules." }
    ],
    dailyStructure: [
      { timeframe: "8:00 AM", title: "Mindful Breakfast", description: "Overnight chia pudding, roasted nuts, citrus zest." },
      { timeframe: "1:30 PM", title: "Power Lunch", description: "Wild rice salad, roasted vegetables, tahini-lemon dressing." },
      { timeframe: "7:00 PM", title: "Restorative Dinner", description: "Herb-crusted salmon, fennel mash, charred asparagus." }
    ],
    signatureMeals: [
      { name: "Mediterranean Glow Bowl", description: "Lentils, blistered peppers, olives, preserved lemon yogurt.", nutrition: "540 cal · 30g protein" },
      { name: "Green Goddess Soup", description: "Broccoli, zucchini, basil, cannellini beans, pumpkin seeds.", nutrition: "380 cal · 22g protein" },
      { name: "Sunset Tonic", description: "Ginger, turmeric, adaptogenic honey, sparkling mineral water.", nutrition: "90 cal · detox friendly" }
    ],
    successMetrics: [
      { label: "Inflammation Markers", value: "-28%", description: "Avg. reduction in CRP after six weeks." },
      { label: "Energy Stability", value: "4.9★", description: "Users report fewer afternoon crashes." },
      { label: "Weight Rhythm", value: "2.1 kg", description: "Average recomposition in first month." }
    ],
    expertTips: [
      "Close the kitchen 2 hours before sleep for hormone alignment.",
      "Pair every starch with herbs, citrus, or greens for satiety.",
      "Block Sunday evenings for batch cooking + mindful planning."
    ],
    overviewHighlights: [
      { title: "Longevity-first plates", description: "Mediterranean science meets modern schedules." },
      { title: "Metabolic balance", description: "Fiber + fats keep glucose and cravings steady." }
    ]
  }
};


