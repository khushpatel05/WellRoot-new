import Navbar from "@/components/Navbar";
import CoursesSection from "@/components/CoursesSection";

const Courses = () => {
  return (
    <div className="min-h-screen pt-16">
      <Navbar />
      {/* Hero Section for Courses */}
      <section className="bg-gradient-to-br from-wellness/10 to-primary/10 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-foreground">
            Expert <span className="text-wellness">Courses</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Learn from certified nutrition experts with our comprehensive courses. 
            Master the art of healthy eating and meal planning for all ages.
          </p>
        </div>
      </section>

      <CoursesSection />
    </div>
  );
};

export default Courses;