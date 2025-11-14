import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Kimani',
    role: 'Form 3 Student',
    school: 'Nairobi School',
    image: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg',
    text: 'SimLab transformed my understanding of Chemistry. The virtual labs helped me grasp concepts I struggled with in class, and the physical lab sessions made it all come alive. I went from barely passing to scoring an A!'
  },
  {
    id: 2,
    name: 'Dr. James Ochieng',
    role: 'Science Department Head',
    school: 'Mombasa High School',
    image: 'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg',
    text: 'Partnering with SimLab was the best decision we made. Our students now have access to experiments we could never afford, and their performance in national exams has improved by 40%. The training for our teachers has been invaluable.'
  },
  {
    id: 3,
    name: 'Grace Wanjiru',
    role: 'Parent',
    school: 'Homeschool Family',
    image: 'https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg',
    text: 'As a homeschooling parent with no science background, I was worried about teaching STEM subjects. SimLab\'s homeschool support program has been a lifesaver. The monthly kits and virtual classes give my children a complete science education.'
  },
  {
    id: 4,
    name: 'David Mutua',
    role: 'Science Fair Winner',
    school: 'Form 4 Student',
    image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg',
    text: 'With SimLab\'s mentorship, I won first place at the national science fair! My mentor helped me refine my climate change project from start to finish. Now I\'m preparing to represent Kenya at the international level.'
  },
  {
    id: 5,
    name: 'Principal Mary Achieng',
    role: 'School Principal',
    school: 'Kisumu Girls School',
    image: 'https://images.pexels.com/photos/5212653/pexels-photo-5212653.jpeg',
    text: 'The equipment rental service saved our school during KCSE exams. Everything was calibrated, delivered on time, and collected after. Our students performed excellently in their practicals, and we didn\'t have to invest in expensive equipment.'
  },
  {
    id: 6,
    name: 'Brian Otieno',
    role: 'Individual Member',
    school: 'University Student',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg',
    text: 'The individual membership is incredibly affordable and gives me access to labs I couldn\'t get at my university. I use the virtual labs for practice and book physical lab time for my research projects. Best investment in my education!'
  }
];

export function TestimonialsSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const next = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goTo = (index: number) => {
    setIsAutoPlaying(false);
    setCurrentIndex(index);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="py-20 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.05)_0%,transparent_70%)]" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            What People Say
          </h2>
          <p className="text-xl text-cyan-100">
            Hear from our students, parents, and partner schools
          </p>
        </div>

        <div className="relative">
          <div className="relative p-8 md:p-12 rounded-2xl bg-slate-800/50 backdrop-blur-sm border border-cyan-500/30">
            <Quote className="absolute top-6 left-6 w-12 h-12 text-cyan-400/20" />

            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="flex-shrink-0">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-cyan-500/30">
                  <img
                    src={currentTestimonial.image}
                    alt={currentTestimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="flex-1 text-center md:text-left">
                <p className="text-cyan-100 text-lg leading-relaxed mb-6">
                  {currentTestimonial.text}
                </p>

                <div>
                  <div className="font-bold text-white text-xl">{currentTestimonial.name}</div>
                  <div className="text-cyan-400">{currentTestimonial.role}</div>
                  <div className="text-cyan-100/60 text-sm">{currentTestimonial.school}</div>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-16 p-3 bg-slate-800 rounded-full border border-cyan-500/30 text-cyan-400 hover:bg-slate-700 hover:border-cyan-500 transition-all"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-16 p-3 bg-slate-800 rounded-full border border-cyan-500/30 text-cyan-400 hover:bg-slate-700 hover:border-cyan-500 transition-all"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        <div className="flex gap-2 justify-center mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goTo(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentIndex ? 'bg-cyan-400 w-8' : 'bg-cyan-400/30'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
