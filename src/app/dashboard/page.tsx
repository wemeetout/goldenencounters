"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, MapPin, DollarSign, Plus, User, LogOut, Bell, Search, Star, MessageSquare } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

import { HOSTS } from "@/lib/data";

export default function Dashboard() {
  const searchParams = useSearchParams();
  const role = searchParams.get("role") || "gentleman"; 
  // Flatten offers from all hosts for the gentleman feed
  const allExperiences = HOSTS.flatMap(host => 
    host.offers.map(offer => ({
      ...offer,
      host: host.name,
      hostImage: host.mainImage,
      hostId: host.id 
    }))
  );
  
  const [experiences, setExperiences] = useState(allExperiences);

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-zinc-800 hidden md:flex flex-col p-6 fixed h-full bg-zinc-950/50 backdrop-blur-xl">
        <div className="mb-10">
          <h2 className="text-2xl font-serif font-bold text-gold-400">We Meet Out</h2>
        </div>
        
        <nav className="space-y-2 flex-1">
          <Button variant="ghost" className="w-full justify-start text-gold-100 hover:text-gold-400 hover:bg-gold-400/10">
            <Search className="mr-2 h-4 w-4" /> Browse
          </Button>
          <Button variant="ghost" className="w-full justify-start text-gray-400 hover:text-gold-400 hover:bg-gold-400/10">
            <Calendar className="mr-2 h-4 w-4" /> My Bookings
          </Button>
          <Button variant="ghost" className="w-full justify-start text-gray-400 hover:text-gold-400 hover:bg-gold-400/10">
            <Bell className="mr-2 h-4 w-4" /> Notifications
          </Button>
          <Button variant="ghost" className="w-full justify-start text-gray-400 hover:text-gold-400 hover:bg-gold-400/10" asChild>
            <Link href="/dashboard/chat">
              <MessageSquare className="mr-2 h-4 w-4" /> Messages
            </Link>
          </Button>
          {role === 'lady' && (
             <Button variant="gold" className="w-full justify-center mt-4 text-black font-bold">
               <Plus className="mr-2 h-4 w-4" /> Create Offer
             </Button>
          )}
        </nav>

        <div className="mt-auto pt-6 border-t border-zinc-800">
           <div className="flex items-center gap-3 mb-4 px-2">
             <div className="w-8 h-8 rounded-full bg-gold-400/20 flex items-center justify-center text-gold-400 border border-gold-400/30">
               <User className="h-4 w-4" />
             </div>
             <div>
               <p className="text-sm font-medium text-white">My Account</p>
               <p className="text-xs text-capitalize text-gray-500">{role}</p>
             </div>
           </div>
           <Button variant="ghost" className="w-full justify-start text-red-400 hover:text-red-300 hover:bg-red-400/10" asChild>
             <Link href="/login"><LogOut className="mr-2 h-4 w-4" /> Sign Out</Link>
           </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-serif font-bold text-white">
              {role === 'gentleman' ? 'Discover Experiences' : 'My Offers'}
            </h1>
            <p className="text-gray-400 mt-1">
              {role === 'gentleman' 
                ? 'Curated dates waiting for your company.' 
                : 'Manage your proposals and upcoming dates.'}
            </p>
          </div>
          <div className="md:hidden">
            {/* Mobile Menu Trigger would go here */}
            <Button variant="outline" size="icon"><User className="h-4 w-4"/></Button>
          </div>
        </header>

        {role === 'gentleman' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {experiences.map((exp) => (
              <Card key={exp.id} className="overflow-hidden group border-zinc-800 bg-zinc-900/40 hover:border-gold-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-gold-900/10">
                <div className="relative h-48">
                  <Image 
                    src={exp.image} 
                    alt={exp.title} 
                    fill 
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                  <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-gold-400 border border-gold-400/20">
                     Waitlist: 2
                  </div>
                </div>
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-xl text-white group-hover:text-gold-400 transition-colors">{exp.title}</CardTitle>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <Link href={`/hosts/${exp.hostId}`} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                      <div className="relative w-6 h-6 rounded-full overflow-hidden border border-gold-400/50">
                         <Image src={exp.hostImage} alt={exp.host} fill className="object-cover" />
                      </div>
                      <span className="text-sm text-gray-300 hover:text-gold-400 transition-colors">with {exp.host}</span>
                    </Link>
                  </div>
                  <CardDescription className="flex items-center text-xs">
                    <MapPin className="w-3 h-3 mr-1" /> {exp.location} &bull; {exp.date}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pb-3">
                  <p className="text-sm text-gray-400 line-clamp-2">{exp.description}</p>
                </CardContent>
                <CardFooter className="pt-3 border-t border-white/5 flex justify-between items-center">
                   <div className="text-sm">
                      <span className="block text-gray-500 text-xs">Honorarium</span>
                      <span className="text-gold-400 font-serif text-lg font-semibold">${exp.fee}</span>
                   </div>
                   <Button size="sm" variant="gold" className="px-6">Request</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-6">
             {/* Lady View: Create Offer Form Mock */}
             <Card className="bg-zinc-900/40 border-gold-400/20">
               <CardHeader>
                 <CardTitle className="text-gold-400">Create a New Proposal</CardTitle>
                 <CardDescription>Describe your dream date and set your expectations.</CardDescription>
               </CardHeader>
               <CardContent>
                 <form className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Title of Experience</Label>
                        <Input placeholder="e.g. A Night at the Ballet" />
                      </div>
                      <div className="space-y-2">
                        <Label>Location</Label>
                        <Input placeholder="City, Venue..." />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Description</Label>
                      <textarea className="w-full min-h-[100px] rounded-md border border-input bg-background px-3 py-2 text-sm border-zinc-800 focus:border-gold-400 bg-black/50" placeholder="Tell the gentleman what to expect..." />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       <div className="space-y-2">
                         <Label>Your Honorarium ($)</Label>
                         <Input type="number" placeholder="500" />
                       </div>
                       <div className="space-y-2">
                         <Label>Estimated Cost of Date ($)</Label>
                         <Input type="number" placeholder="200" />
                       </div>
                    </div>
                 </form>
               </CardContent>
               <CardFooter className="justify-end">
                 <Button variant="gold" className="w-full md:w-auto">Publish Proposal</Button>
               </CardFooter>
             </Card>

             <h2 className="text-2xl font-serif font-bold text-white mt-8 mb-4">Your Active Proposals</h2>
             <div className="rounded-md border border-zinc-800 bg-black/20 p-8 text-center text-gray-500">
               <p>No active proposals yet. Create one above to get started.</p>
             </div>
          </div>
        )}
      </main>
    </div>
  );
}
