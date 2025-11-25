import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Clock, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

// You can use React Helmet or a similar library for managing document head in Vite
// For now, we'll just define the title and description as constants
const pageTitle = "Nail Artistry Services | Beauty & Relaxation";
const pageDescription = "Expert nail design and care for stunning, healthy nails with the latest trends and techniques.";

export default function NailArtistry() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-pink-600 to-rose-600 text-white py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold mb-6">Nail Artistry</h1>
            <p className="text-xl sm:text-2xl text-pink-100 max-w-3xl mx-auto">
              Transform your nails into stunning works of art with our expert nail care and design services.
            </p>
          </div>
        </div>
        <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 w-24 h-2 bg-pink-400 rounded-full"></div>
      </section>

      {/* Service Details */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-80 sm:h-[500px] rounded-xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1604654894610-d4ffb7acb133?q=80&w=1000&auto=format&fit=crop"
                alt="Nail Artistry"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="inline-flex items-center bg-pink-100 text-pink-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4 mr-2" />
                Premium Service
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900 mb-6">
                Expert Nail Care & Design
              </h2>
              <p className="text-gray-600 text-lg mb-8">
                Our nail artistry services combine the latest techniques with premium products to give you beautiful, healthy nails that make a statement. From classic manicures to intricate nail art, our skilled technicians will bring your vision to life.
              </p>
              
              <div className="space-y-6 mb-10">
                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-pink-100 p-2 rounded-lg">
                    <Sparkles className="w-6 h-6 text-pink-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-900">Custom Designs</h3>
                    <p className="text-gray-600 mt-1">Hand-painted designs, 3D nail art, and the latest trends</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-pink-100 p-2 rounded-lg">
                    <Calendar className="w-6 h-6 text-pink-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-900">Flexible Appointments</h3>
                    <p className="text-gray-600 mt-1">Book at your convenience with our easy scheduling</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-pink-100 p-2 rounded-lg">
                    <Clock className="w-6 h-6 text-pink-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-900">Duration</h3>
                    <p className="text-gray-600 mt-1">30-90 minutes depending on service</p>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-6 text-lg font-semibold rounded-full transition-all duration-300 group"
                  asChild
                >
                  <Link to="/booking?service=nail-artistry" className="group">
                    Book Your Appointment
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button 
                  variant="outline" 
                  className="border-pink-600 text-pink-600 hover:bg-pink-50 px-8 py-6 text-lg font-medium rounded-full transition-all duration-300"
                  asChild
                >
                  <Link to="tel:+263716264988">
                    Call Us Now
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900 mb-4">
              Our Nail Services
            </h2>
            <div className="w-20 h-1 bg-pink-500 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Classic Manicure",
                price: "$35",
                description: "Basic nail care with cuticle treatment, shaping, and polish.",
                duration: "30 min"
              },
              {
                title: "Gel Manicure",
                price: "$45",
                description: "Long-lasting gel polish with UV/LED curing for chip-free wear.",
                duration: "45 min"
              },
              {
                title: "Nail Art Design",
                price: "From $15",
                description: "Custom nail art designs to express your unique style.",
                duration: "15-30 min"
              },
              {
                title: "Spa Pedicure",
                price: "$55",
                description: "Luxurious foot treatment with exfoliation and massage.",
                duration: "60 min"
              },
              {
                title: "Acrylic Extensions",
                price: "From $60",
                description: "Durable nail extensions with custom shaping.",
                duration: "90 min"
              },
              {
                title: "Nail Repair",
                price: "From $10",
                description: "Fix broken or damaged nails with our expert repair service.",
                duration: "20 min"
              }
            ].map((service, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-semibold text-gray-900">{service.title}</h3>
                    <span className="bg-pink-100 text-pink-800 text-sm font-semibold px-3 py-1 rounded-full">
                      {service.price}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock className="w-4 h-4 mr-1" />
                    {service.duration}
                  </div>
                </div>
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
                  <Button 
                    className="w-full bg-pink-600 hover:bg-pink-700 text-white"
                    asChild
                  >
                    <Link to="/booking">
                      Book Now
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-pink-600 to-rose-600 text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-display font-bold mb-6">
            Ready for Beautiful Nails?
          </h2>
          <p className="text-xl text-pink-100 max-w-2xl mx-auto mb-8">
            Book your nail appointment today and experience the difference of professional nail care.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button 
              className="bg-white text-pink-600 hover:bg-pink-50 px-8 py-6 text-lg font-semibold rounded-full transition-all duration-300 group"
              asChild
            >
              <Link to="/booking">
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
      </section>
    </div>
  );
}
