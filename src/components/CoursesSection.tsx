import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, Play, BookOpen, Award } from "lucide-react";
import { courses } from "@/data/courses";
import { formatUsdToInr } from "@/utils/currency";
import { useNavigate } from "react-router-dom";

const CoursesSection = () => {
  const navigate = useNavigate();
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Expert <span className="text-primary">Nutrition Courses</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Learn from certified nutritionists and health experts with our comprehensive course library
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <Card key={course.id} className="overflow-hidden transition-all duration-300 hover:shadow-hero hover:scale-105 bg-gradient-card">
              {/* Course Image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={course.image} 
                  alt={course.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute top-4 right-4">
                  <Badge className={`${
                    course.level === 'Beginner' ? 'bg-wellness' :
                    course.level === 'Intermediate' ? 'bg-nutrition' :
                    'bg-health'
                  } text-white`}>
                    {course.level}
                  </Badge>
                </div>
                <div className="absolute top-4 left-4">
                  <Badge className="bg-white/90 text-foreground">
                    {course.category}
                  </Badge>
                </div>
                <div className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Button variant="hero" size="icon" className="rounded-full">
                    <Play className="w-6 h-6" />
                  </Button>
                </div>
              </div>

              {/* Course Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-foreground">{course.title}</h3>
                <p className="text-muted-foreground mb-4 line-clamp-3">{course.description}</p>

                {/* Instructor */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <Award className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{course.instructor}</span>
                </div>

                {/* Course stats */}
                <div className="grid grid-cols-3 gap-4 mb-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <BookOpen className="w-4 h-4" />
                    <span>{course.lessons} lessons</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{course.students}</span>
                  </div>
                </div>

                {/* Rating and Price */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(course.rating) 
                              ? 'text-nutrition' 
                              : 'text-gray-300'
                          }`}
                        >
                          ⭐
                        </div>
                      ))}
                    </div>
                    <span className="text-sm font-medium">({course.rating})</span>
                  </div>
                  <div className="text-2xl font-bold text-primary">{formatUsdToInr(course.price)}</div>
                </div>

                {/* Enroll Button */}
                <Button className="w-full" variant="nutrition" onClick={() => navigate(`/courses/${course.id}/enroll`)}>
                  Enroll Now
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* View All Courses Button */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="px-8">
            View All Courses
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;