import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Calendar, Clock, Heart, Sparkles, Star } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    id: 1,
    title: "Nail Artistry",
    slug: "nail-artistry",
    description: "Expert nail design and care for stunning, healthy nails with the latest trends and techniques.",
    price: "From $35",
    image: "https://images.unsplash.com/photo-1604654894610-d4ffb7acb133?q=80&w=1000&auto=format&fit=crop",
    icon: <Sparkles className="w-6 h-6 text-pink-400" />,
    bgColor: "bg-pink-100",
    textColor: "text-pink-600"
  },
  {
    id: 2,
    title: "Makeup Services",
    slug: "makeup-services",
    description: "Professional makeup for any occasion, from natural beauty to glamorous transformations.",
    price: "From $45",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1000&auto=format&fit=crop",
    icon: <Heart className="w-6 h-6 text-rose-400" />,
    bgColor: "bg-rose-100",
    textColor: "text-rose-600"
  },
  {
    id: 3,
    title: "Massage Therapy",
    slug: "massage-therapy",
    description: "Therapeutic massage for ultimate relaxation, stress relief, and wellness.",
    price: "From $65",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1000&auto=format&fit=crop",
    icon: <Sparkles className="w-6 h-6 text-purple-400" />,
    bgColor: "bg-purple-100",
    textColor: "text-purple-600"
  },
  {
    id: 4,
    title: "Skincare Treatment",
    slug: "skincare-treatment",
    description: "Luxurious facials and treatments for radiant, glowing skin.",
    price: "From $55",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1000&auto=format&fit=crop",
    icon: <Star className="w-6 h-6 text-amber-400" />,
    bgColor: "bg-amber-100",
    textColor: "text-amber-600"
  }
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-pink-600 to-rose-600 text-white py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold mb-6">Our Services</h1>
            <p className="text-xl sm:text-2xl text-pink-100 max-w-3xl mx-auto">
              Discover our range of premium beauty and wellness services designed to make you look and feel your best.
            </p>
          </div>
        </div>
        <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 w-24 h-2 bg-pink-400 rounded-full"></div>
      </section>

      {/* Services Grid */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {services.map((service) => (
              <Card key={service.id} className="group overflow-hidden transition-all duration-300 hover:shadow-xl border border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-2">
                  <div className="relative h-64 md:h-auto">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                      <Button 
                        asChild
                        className="bg-white text-pink-600 hover:bg-pink-50 px-6 py-3 font-semibold rounded-full transition-all duration-300 transform translate-y-4 group-hover:translate-y-0"
                      >
                        <Link 
                          to={`/services/${service.slug}`} 
                          className="group inline-flex items-center text-sm font-medium text-pink-600 hover:text-pink-700 transition-colors"
                        >
                          Learn more <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col justify-between">
                    <div>
                      <div className={`w-12 h-12 ${service.bgColor} rounded-lg flex items-center justify-center mb-4`}>
                        {service.icon}
                      </div>
                      <CardTitle className="text-2xl font-display font-bold text-gray-900 mb-2">
                        {service.title}
                      </CardTitle>
                      <CardDescription className="text-gray-600 mb-4">
                        {service.description}
                      </CardDescription>
                    </div>
                    <div>
                      <div className="flex items-center text-sm text-gray-500 mb-4">
                        <Clock className="w-4 h-4 mr-2" />
                        <span>60-90 minutes</span>
                        <span className="mx-2">•</span>
                        <span className={`font-semibold ${service.textColor}`}>{service.price}</span>
                      </div>
                      <Button 
                        asChild
                        className="w-full bg-pink-600 hover:bg-pink-700 text-white"
                      >
                        <Link to={`/booking?service=${service.slug}`}>
                          Book Now
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-pink-500 to-rose-500 text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-display font-bold mb-6">
              Ready to Experience the Difference?
            </h2>
            <p className="text-xl text-pink-100 mb-8">
              Book your appointment today and treat yourself to a luxurious beauty experience.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button 
                className="bg-white text-pink-600 hover:bg-pink-50 px-8 py-6 text-lg font-semibold rounded-full transition-all duration-300 group"
                asChild
              >
                <Link 
                  to="/booking"
                  className="group inline-flex items-center text-sm font-medium text-pink-600 hover:text-pink-700 transition-colors"
                >
                  Book Your Appointment
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button 
                variant="outline" 
                className="border-white text-white hover:bg-white/10 px-8 py-6 text-lg font-medium rounded-full transition-all duration-300"
                asChild
              >
                <Link to="tel:+263716264988">
                  Call Us: +263 71 626 4988
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
