export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  duration: string;
  students: number;
  rating: number;
  level: "Beginner" | "Intermediate" | "Advanced";
  category: string;
  image: string;
  price: number;
  lessons: number;
}

export const courses: Course[] = [
  {
    id: "1",
    title: "Nutrition Fundamentals for Parents",
    description: "Learn the basics of child nutrition and meal planning for growing kids",
    instructor: "Dr. Sarah Johnson",
    duration: "4 weeks",
    students: 1250,
    rating: 4.9,
    level: "Beginner",
    category: "Child Nutrition",
    image: "https://images.unsplash.com/photo-1618160702438-9b02ab6515c9",
    price: 99,
    lessons: 12
  },
  {
    id: "2",
    title: "Teen Athlete Nutrition Mastery",
    description: "Optimize performance and health for teenage athletes with specialized meal plans",
    instructor: "Coach Mike Wilson",
    duration: "6 weeks",
    students: 890,
    rating: 4.8,
    level: "Intermediate",
    category: "Sports Nutrition",
    image: "https://images.unsplash.com/photo-1535268647677-300dbf3d78d1",
    price: 149,
    lessons: 18
  },
  {
    id: "3",
    title: "Adult Wellness & Longevity",
    description: "Comprehensive nutrition strategies for healthy aging and disease prevention",
    instructor: "Dr. Maria Rodriguez",
    duration: "8 weeks",
    students: 2100,
    rating: 4.9,
    level: "Advanced",
    category: "Adult Health",
    image: "https://images.unsplash.com/photo-1465379944081-7f47de8d74ac",
    price: 199,
    lessons: 24
  }
];

export const getCourseById = (courseId: string) => courses.find(course => course.id === courseId);


