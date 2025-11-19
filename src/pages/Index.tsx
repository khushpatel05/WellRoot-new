import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/Footer";

const Index = () => {

  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      
      {/* Nutrition Knowledge Section */}
      <section className="py-20 bg-gradient-to-b from-background to-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-foreground">
              Science-Based <span className="text-primary">Nutrition</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Discover the power of proper nutrition backed by scientific research and expert knowledge
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {/* Balanced Nutrition */}
            <div className="bg-card rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="w-full h-48 mb-6 rounded-lg overflow-hidden">
                <img 
                  src="/src/assets/hero-nutrition.jpg" 
                  alt="Balanced nutrition with colorful fruits and vegetables"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">Balanced Nutrition</h3>
              <p className="text-muted-foreground mb-4">
                Learn the fundamentals of creating balanced meals that provide all essential nutrients your body needs for optimal health and energy.
              </p>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Macronutrient balance</li>
                <li>• Micronutrient density</li>
                <li>• Portion control</li>
              </ul>
            </div>

            {/* Age-Specific Nutrition */}
            <div className="bg-card rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="w-full h-48 mb-6 rounded-lg overflow-hidden">
                <img 
                  src="/src/assets/kids-nutrition.jpg" 
                  alt="Healthy family meal with nutritious foods"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">Life Stage Nutrition</h3>
              <p className="text-muted-foreground mb-4">
                Understand how nutritional needs change throughout life stages, from early childhood to senior years.
              </p>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Growth & development</li>
                <li>• Metabolic changes</li>
                <li>• Preventive nutrition</li>
              </ul>
            </div>

            {/* Healthy Habits */}
            <div className="bg-card rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="w-full h-48 mb-6 rounded-lg overflow-hidden">
                <img 
                  src="/src/assets/adult-nutrition.jpg" 
                  alt="Healthy lifestyle with exercise and nutrition"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">Sustainable Habits</h3>
              <p className="text-muted-foreground mb-4">
                Build lasting healthy eating habits that fit your lifestyle and promote long-term wellness.
              </p>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Meal planning</li>
                <li>• Mindful eating</li>
                <li>• Lifestyle integration</li>
              </ul>
            </div>
          </div>

          {/* Nutrition Facts Section */}
          <div className="bg-gradient-to-r from-primary/10 to-wellness/10 rounded-2xl p-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-4 text-foreground">
                  Why Proper Nutrition Matters
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <p className="text-muted-foreground">
                      <strong className="text-foreground">Energy & Performance:</strong> Proper nutrition provides sustained energy and enhances physical and mental performance.
                    </p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-wellness rounded-full mt-2"></div>
                    <p className="text-muted-foreground">
                      <strong className="text-foreground">Disease Prevention:</strong> A balanced diet can reduce the risk of chronic diseases by up to 80%.
                    </p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <p className="text-muted-foreground">
                      <strong className="text-foreground">Mental Health:</strong> Nutrient-rich foods support brain health and emotional well-being.
                    </p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-card rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-primary mb-1">80%</div>
                  <div className="text-sm text-muted-foreground">Disease Prevention</div>
                </div>
                <div className="bg-card rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-wellness mb-1">25%</div>
                  <div className="text-sm text-muted-foreground">Energy Boost</div>
                </div>
                <div className="bg-card rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-primary mb-1">90%</div>
                  <div className="text-sm text-muted-foreground">Better Sleep</div>
                </div>
                <div className="bg-card rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-wellness mb-1">70%</div>
                  <div className="text-sm text-muted-foreground">Mood Improvement</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-wellness text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Start Your Nutrition Journey Today
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of people who have transformed their health with our personalized nutrition plans and expert guidance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-white text-primary font-semibold rounded-lg hover:bg-white/90 transition-colors">
              View Diet Plans
            </button>
            <button className="px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-primary transition-all">
              Explore Courses
            </button>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Index;
