"use client";

import { HOSTS } from "@/lib/data";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { motion } from "framer-motion";
import { ArrowRight, Star, Heart, Shield, Calendar, MapPin } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  const encounters = HOSTS.flatMap(host => 
    host.offers.map(offer => ({
      ...offer,
      id: offer.id,
      title: offer.title,
      host: host.name,
      hostId: host.id,
      age: host.age,
      location: host.location,
      price: offer.fee,
      image: offer.image,
      hostImage: host.mainImage,
      type: offer.type
    }))
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-background z-10" />
          <Image 
            src="/images/hero.png" 
            alt="Luxury Atmosphere" 
            fill
            className="object-cover"
            priority
          />
        </div>
        
        <div className="container relative z-20 text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-gold-400 mb-6 drop-shadow-lg">
              Golden Encounters
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-2xl mx-auto font-light">
              Where exceptional company meets unforgettable experiences. 
              Curated dates for the distinguished gentleman.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="gold" className="text-lg px-8" asChild>
                <Link href="/dashboard?role=gentleman">Find an Experience</Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 border-gold-400 text-gold-400 hover:bg-gold-400/10" asChild>
                <Link href="/login?role=lady">Become a Host</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 bg-zinc-950">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-gold-400 mb-4">The Golden Standard</h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              A refined platform connecting those who appreciate the finer things with those who embody them.
            </p>
          </div>

          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            <motion.div variants={item} className="text-center p-6 border border-gold-900/20 rounded-xl bg-black/20">
              <div className="w-16 h-16 bg-gold-400/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Star className="text-gold-400 w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-100">Curated Experiences</h3>
              <p className="text-gray-400">
                Ladies propose exclusive date ideas, from high-end dining to luxury travel.
              </p>
            </motion.div>

            <motion.div variants={item} className="text-center p-6 border border-gold-900/20 rounded-xl bg-black/20">
              <div className="w-16 h-16 bg-gold-400/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="text-gold-400 w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-100">Verified & Secure</h3>
              <p className="text-gray-400">
                A safe community where discretion and authenticity are paramount for all members.
              </p>
            </motion.div>

            <motion.div variants={item} className="text-center p-6 border border-gold-900/20 rounded-xl bg-black/20">
              <div className="w-16 h-16 bg-gold-400/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="text-gold-400 w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-100">Mutual Appreciation</h3>
              <p className="text-gray-400">
                Gentlemen support the experience and the company, ensuring a delightful time for both.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Encounters */}
      <section className="py-24 bg-background">
        <div className="container px-4 mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif text-white mb-2">Our Elite Companions</h2>
              <p className="text-gold-400 font-medium">Discover the beautiful hosts behind the experiences</p>
            </div>
            <Link href="/dashboard" className="text-sm text-gray-400 hover:text-white flex items-center transition-colors">
              View all <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {encounters.map((encounter) => (
              <Card key={encounter.id} className="group overflow-hidden border-zinc-800 bg-zinc-900/40 hover:border-gold-500/50 transition-all duration-300">
                {/* Host Image Prominent */}
                <div className="relative h-80 overflow-hidden">
                  <Image 
                    src={encounter.hostImage} 
                    alt={encounter.host} 
                    fill 
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                  
                  <div className="absolute bottom-4 left-4 z-10">
                     <h3 className="text-2xl font-serif text-white">{encounter.host}, {encounter.age}</h3>
                     <p className="text-gold-400 text-sm flex items-center"><MapPin className="w-3 h-3 mr-1" /> {encounter.location}</p>
                  </div>
                </div>
                
                <CardContent className="pt-6 relative">
                  <div className="absolute top-[-20px] right-6 w-12 h-12 rounded-full border-2 border-gold-400 overflow-hidden shadow-lg bg-black">
                     <Image src={encounter.image} alt="Experience" fill className="object-cover" />
                  </div>
                  
                  <div className="mb-4">
                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">PROPOSES</p>
                    <h4 className="text-lg font-medium text-gray-200 group-hover:text-gold-300 transition-colors">{encounter.title}</h4>
                  </div>
                  
                  <div className="flex items-center justify-between py-3 border-t border-white/5">
                     <div>
                       <p className="text-xs text-gray-500">Honorarium</p>
                       <p className="text-gold-400 font-serif text-xl">${encounter.price}</p>
                     </div>
                     <Button size="sm" variant="outline" className="border-gold-900/50 hover:bg-gold-400 hover:text-black hover:border-gold-400" asChild>
                       <Link href={`/hosts/${encounter.hostId}`}>View Profile</Link>
                     </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-gold-900/30 bg-gradient-to-b from-black to-zinc-900">
        <div className="container px-4 mx-auto text-center">
          <h2 className="text-4xl font-serif text-white mb-8">Ready for a Golden Encounter?</h2>
          <div className="flex flex-col sm:flex-row gap-6 justify-center max-w-md mx-auto">
            <Button size="lg" variant="gold" className="w-full" asChild>
               <Link href="/login?role=gentleman">Join as a Gentleman</Link>
            </Button>
            <Button size="lg" variant="outline" className="w-full border-zinc-700 hover:border-gold-400" asChild>
               <Link href="/login?role=lady">Join as a Lady</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
