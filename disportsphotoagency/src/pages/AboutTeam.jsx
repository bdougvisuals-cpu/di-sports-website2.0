import React from "react";
import { Card, CardContent } from "@/components/ui/card";

export default function AboutTeam() {
  const teamMembers = [
    {
      name: "Dennis Rojas",
      role: "Owner",
      image: "https://images.squarespace-cdn.com/content/v1/67283f41deffc04f0d83c2cc/e6671e79-4a5b-4bc6-a971-e0554532b5f7/_JSX8944.jpg?format=2500w",
      bio: "Dennis Rojas is the founder and lead photographer of DI Sports Photo Agency. He has driven the agency's expansion into various sports and built a team of talented photographers and creatives who deliver top-tier sports coverage nationwide. Dennis has worked with professional organizations including MLS clubs, the Ecuadorian National Team, Rutgers University, and captured momentous matches like the 2024 Copa America Final. His leadership and commitment to storytelling has positioned DI Sports as a rising force in the industry."
    },
    {
      name: "Brayden Douglas",
      role: "College Sports Director",
      image: "https://images.squarespace-cdn.com/content/v1/67283f41deffc04f0d83c2cc/e42dc94a-fd97-464c-8072-e08581820c79/c02f3420-737c-4806-af65-10c2a544768c.jpg?format=2500w",
      bio: "Brayden Douglas is a talented sports photographer specializing in college sports coverage at DI Sports Photo Agency. He has worked with teams including Northwestern, University of Iowa, Purdue, University of Wisconsin, and pro clubs like Chicago Fire and Inter Miami FC. Brayden has built a reputation through his visuals and dedication to storytelling, making him a leader in the agency."
    },
    {
      name: "Jackson Harvey",
      role: "Lead Photographer & Graphic Designer",
      image: "https://images.squarespace-cdn.com/content/v1/67283f41deffc04f0d83c2cc/a6487566-f29e-4122-8f03-caefd810d2cc/NJA06517+2.JPG?format=2500w",
      bio: "Jackson Harvey is a lead photographer and graphic designer for DI Sports, bringing over five years of industry experience to the team. Known for his work with high-profile clients such as LeBron James, Deion Sanders, Travis Hunter, Notre Dame Basketball, and the Indianapolis Colts, Jackson has established himself as a top professional in sports media. His experience and dedication to quality make him a standout leader within DI Sports Agency."
    },
    {
      name: "Cameron Williams",
      role: "Senior Writer and Editor",
      image: "https://images.squarespace-cdn.com/content/v1/67283f41deffc04f0d83c2cc/77f4ef7f-5877-4253-b781-73f8b4046895/IMG_5586.jpeg?format=2500w",
      bio: "Cameron Williams is a senior writer and editor at DI Sports, responsible for editorial direction and post-production. His expertise in storytelling and content refinement ensures every piece of coverage meets the highest standards."
    }
  ];

  return (
    <div className="min-h-screen" style={{backgroundColor: '#1a1a1a'}}>
      {/* Hero Section */}
      <div className="text-white py-8 md:py-12 px-4 md:px-6" style={{background: 'linear-gradient(135deg, #0f1f40 0%, #1a2f5a 100%)'}}>
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6">About Our Team</h1>
          <p className="text-base md:text-lg max-w-4xl leading-relaxed" style={{color: '#b4d6e0'}}>
            At DI Sports, we are passionate storytellers committed to capturing the intensity, excitement, and emotion of sports. Our team is made up of experienced photojournalists, videographers, writers, and editors who specialize in delivering high-quality, dynamic coverage across a wide range of sporting events.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* About Section */}
        <div className="mb-12 md:mb-16">
          <div className="rounded-2xl p-6 md:p-8" style={{backgroundColor: '#2a2a2a'}}>
            <p className="text-base md:text-lg leading-relaxed mb-3 md:mb-4" style={{color: '#b4d6e0'}}>
              We understand that every game, match, and competition tells a unique story. That's why our photographers combine technical skill with a keen eye for the decisive moments. Freezing those split-second plays, celebrations, and expressions that define the spirit of the sport.
            </p>
            <p className="text-base md:text-lg leading-relaxed mb-3 md:mb-4" style={{color: '#b4d6e0'}}>
              Beyond technical expertise, our team thrives on collaboration, professionalism, and a shared love of sports. Whether on the sidelines, in the stands, or courtside, we are dedicated to producing content that not only informs but inspires fans, teams, and media outlets alike.
            </p>
            <p className="text-base md:text-lg leading-relaxed" style={{color: '#b4d6e0'}}>
              At DI Sports Photo Agency, capturing the game is more than a job—it's our passion. We bring the energy, emotion, and story of every event to life, one shot at a time.
            </p>
          </div>
        </div>

        {/* Mission Section */}
        <div className="mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6 text-white">Our Mission</h2>
          <div className="rounded-2xl p-6 md:p-8" style={{backgroundColor: '#2a2a2a'}}>
            <p className="text-base md:text-lg leading-relaxed mb-3 md:mb-4" style={{color: '#b4d6e0'}}>
              At DI Sports Photo Agency, our mission is to capture the heart of sports—every moment, every play, and every emotion—with precision and passion. We strive to provide athletes, teams, media outlets, and fans with compelling, high-quality imagery that tells the true story of every game.
            </p>
            <p className="text-base md:text-lg leading-relaxed" style={{color: '#b4d6e0'}}>
              We are dedicated to excellence, integrity, and innovation in sports photography, constantly pushing the boundaries of visual storytelling. Our goal is not just to document events, but to create images that inspire, celebrate athletic achievement, and preserve unforgettable moments for generations to come.
            </p>
          </div>
        </div>

        {/* Team Section */}
        <div>
          <h2 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8 text-white">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="border-none overflow-hidden hover:shadow-xl transition-shadow duration-300" style={{backgroundColor: '#2a2a2a'}}>
                <div className="relative h-48 md:h-64 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-4 md:p-6">
                  <h3 className="text-lg md:text-xl font-bold mb-2 text-white">{member.name}</h3>
                  <p className="text-sm mb-2 md:mb-3 font-semibold" style={{color: '#b4d6e0'}}>{member.role}</p>
                  <p className="text-sm leading-relaxed" style={{color: '#808185'}}>{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}