import { HOSTS } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, ArrowLeft, Heart, Star, Globe, Ruler, MessageSquare } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function HostProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const host = HOSTS.find((h) => h.id === id);

  if (!host) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Hero Header */}
      <div className="relative h-[60vh] w-full">
        <Image
          src={host.mainImage}
          alt={host.name}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        <Link href="/dashboard" className="absolute top-8 left-8 z-10">
          <Button variant="ghost" className="text-white hover:text-gold-400 hover:bg-black/20">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard
          </Button>
        </Link>
        <div className="absolute bottom-0 left-0 w-full p-8 container mx-auto">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-2">{host.name}</h1>
          <p className="text-xl text-gold-400 font-medium mb-4">{host.role}</p>
          <div className="flex flex-wrap items-center gap-6 text-gray-300 text-sm mb-6">
             <span className="flex items-center"><MapPin className="w-4 h-4 mr-1 text-gold-500" /> {host.location}</span>
             <span className="flex items-center"><Ruler className="w-4 h-4 mr-1 text-gold-500" /> {host.height}</span>
             <span className="flex items-center"><Globe className="w-4 h-4 mr-1 text-gold-500" /> {host.languages.join(", ")}</span>
          </div>
          <Link href={`/dashboard/chat?with=${host.id}`}>
            <Button variant="outline" className="border-gold-400 text-gold-400 hover:bg-gold-400 hover:text-black">
                <MessageSquare className="w-4 h-4 mr-2" /> Send Message
            </Button>
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-12 grid md:grid-cols-3 gap-12">
        {/* Main Info */}
        <div className="md:col-span-2 space-y-12">
          {/* Bio */}
          <section>
            <h2 className="text-2xl font-serif text-gold-400 mb-4">About Me</h2>
            <p className="text-gray-300 leading-relaxed text-lg font-light">
              {host.bio}
            </p>
          </section>

          {/* New: Quick Traits */}
           <section>
            <h3 className="text-lg font-serif text-white mb-4">Personality</h3>
            <div className="flex flex-wrap gap-2">
              {host.traits.map(trait => (
                <span key={trait} className="px-3 py-1 rounded-full border border-gold-900/40 bg-gold-400/5 text-gold-200 text-sm">
                  {trait}
                </span>
              ))}
            </div>
          </section>

           <section>
            <h3 className="text-lg font-serif text-white mb-4">Interests</h3>
            <div className="flex flex-wrap gap-2">
              {host.interests.map(interest => (
                <span key={interest} className="px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900 text-gray-400 text-sm">
                  {interest}
                </span>
              ))}
            </div>
          </section>

          {/* Gallery */}
          <section>
            <h2 className="text-2xl font-serif text-gold-400 mb-6">Gallery</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {host.gallery.map((img, idx) => (
                <div key={idx} className="relative aspect-[3/4] overflow-hidden rounded-lg group">
                   <Image 
                     src={img} 
                     alt={`${host.name} gallery ${idx}`} 
                     fill 
                     className="object-cover transition-transform duration-500 group-hover:scale-110"
                   />
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar Actions */}
        <div className="space-y-6">
           <Card className="bg-zinc-900/40 border-gold-900/30 sticky top-24">
             <CardContent className="pt-6">
               <h3 className="text-xl font-serif text-white mb-4">Current Invitation</h3>
               {host.offers.map(offer => (
                 <div key={offer.id} className="mb-6 pb-6 border-b border-white/5 last:border-0 last:mb-0 last:pb-0">
                    <div className="relative h-40 rounded-md overflow-hidden mb-3">
                      <Image src={offer.image} alt={offer.title} fill className="object-cover" />
                    </div>
                    <h4 className="font-medium text-gold-200 mb-1">{offer.title}</h4>
                    <p className="text-xs text-gray-400 mb-3 line-clamp-2">{offer.description}</p>
                    <div className="flex justify-between items-center mb-4 text-sm">
                       <span className="text-gray-500">Honorarium</span>
                       <span className="text-white font-semibold">${offer.fee}</span>
                    </div>
                    <Button className="w-full" variant="gold" asChild>
                      <Link href={`/dashboard?role=gentleman&request=${offer.id}`}>Request Date</Link>
                    </Button>
                 </div>
               ))}
             </CardContent>
           </Card>
        </div>
      </div>
    </div>
  );
}
