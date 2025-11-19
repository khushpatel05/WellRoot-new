import kidsImage from "@/assets/kids-nutrition.jpg";
import teenImage from "@/assets/teen-nutrition.jpg";
import adultImage from "@/assets/adult-nutrition.jpg";

export interface DietPlan {
  id: string;
  title: string;
  description: string;
  image: string;
  duration: string;
  servings: number;
  rating: number;
  price: number;
  difficulty: "Easy" | "Medium" | "Advanced";
  tags: string[];
  ageGroup: "toddlers" | "children" | "teenagers" | "adults";
  nutrition: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
}

export const dietPlans: DietPlan[] = [
  {
    id: "toddler-1",
    title: "Rainbow Toddler Meals",
    description: "Colorful, fun meals that encourage healthy eating habits in young children",
    image: kidsImage,
    duration: "7 days",
    servings: 4,
    rating: 4.9,
    price: 49,
    difficulty: "Easy",
    tags: ["Finger Foods", "Colorful", "Organic"],
    ageGroup: "toddlers",
    nutrition: { calories: 1200, protein: 45, carbs: 180, fat: 40 }
  },
  {
    id: "toddler-2",
    title: "Growing Minds Nutrition",
    description: "Brain-boosting foods designed for cognitive development in toddlers",
    image: kidsImage,
    duration: "14 days",
    servings: 4,
    rating: 4.8,
    price: 59,
    difficulty: "Easy",
    tags: ["Brain Food", "DHA Rich", "Soft Textures"],
    ageGroup: "toddlers",
    nutrition: { calories: 1150, protein: 42, carbs: 175, fat: 38 }
  },
  {
    id: "child-1",
    title: "Active Kids Energy Plan",
    description: "High-energy meals perfect for active children with balanced nutrition",
    image: kidsImage,
    duration: "14 days",
    servings: 6,
    rating: 4.7,
    price: 79,
    difficulty: "Easy",
    tags: ["High Energy", "School Lunch", "Kid Approved"],
    ageGroup: "children",
    nutrition: { calories: 1800, protein: 65, carbs: 250, fat: 60 }
  },
  {
    id: "child-2",
    title: "Picky Eater Solutions",
    description: "Creative meal ideas that even the pickiest eaters will love",
    image: kidsImage,
    duration: "21 days",
    servings: 6,
    rating: 4.9,
    price: 89,
    difficulty: "Medium",
    tags: ["Picky Eater", "Hidden Veggies", "Fun Shapes"],
    ageGroup: "children",
    nutrition: { calories: 1750, protein: 62, carbs: 240, fat: 58 }
  },
  {
    id: "teen-1",
    title: "Teen Athlete Performance",
    description: "Optimized nutrition for teenage athletes and active teens",
    image: teenImage,
    duration: "30 days",
    servings: 8,
    rating: 4.8,
    price: 119,
    difficulty: "Medium",
    tags: ["Sports Nutrition", "High Protein", "Performance"],
    ageGroup: "teenagers",
    nutrition: { calories: 2800, protein: 140, carbs: 350, fat: 95 }
  },
  {
    id: "teen-2",
    title: "Growing Teen Essentials",
    description: "Complete nutrition for healthy growth and development during teenage years",
    image: teenImage,
    duration: "28 days",
    servings: 6,
    rating: 4.6,
    price: 109,
    difficulty: "Easy",
    tags: ["Growth Support", "Hormone Balance", "Skin Health"],
    ageGroup: "teenagers",
    nutrition: { calories: 2400, protein: 100, carbs: 300, fat: 80 }
  },
  {
    id: "adult-1",
    title: "Adult Wellness Foundation",
    description: "Comprehensive nutrition plan for optimal adult health and vitality",
    image: adultImage,
    duration: "30 days",
    servings: 4,
    rating: 4.9,
    price: 129,
    difficulty: "Medium",
    tags: ["Anti-Aging", "Heart Health", "Weight Management"],
    ageGroup: "adults",
    nutrition: { calories: 2000, protein: 150, carbs: 200, fat: 70 }
  },
  {
    id: "adult-2",
    title: "Longevity & Vitality",
    description: "Science-backed nutrition for healthy aging and disease prevention",
    image: adultImage,
    duration: "60 days",
    servings: 4,
    rating: 4.8,
    price: 159,
    difficulty: "Advanced",
    tags: ["Longevity", "Antioxidants", "Mediterranean"],
    ageGroup: "adults",
    nutrition: { calories: 1900, protein: 140, carbs: 180, fat: 65 }
  }
];

export const getDietPlanById = (planId: string) => dietPlans.find(plan => plan.id === planId);


