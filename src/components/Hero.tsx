import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Briefcase, TrendingUp, Users } from "lucide-react";
import { useState } from "react";

interface HeroProps {
  onSearch: (query: string) => void;
}

export const Hero = ({ onSearch }: HeroProps) => {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  return (
    <section className="relative overflow-hidden gradient-hero text-white py-20 md:py-32">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLW9wYWNpdHk9IjAuMDUiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 animate-float">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm font-medium">1000+ Student Opportunities</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Your Dream Job
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-200 to-white">
              All in One Place
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            We aggregate student-friendly opportunities from multiple job portals so you can focus on what matters—landing your dream role.
          </p>

          <form onSubmit={handleSearch} className="flex gap-3 max-w-2xl mx-auto mb-12">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search jobs, companies, or keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-14 bg-white/95 backdrop-blur-sm border-0 shadow-lg text-foreground"
              />
            </div>
            <Button type="submit" size="lg" className="h-14 px-8 bg-secondary hover:bg-secondary/90 shadow-lg">
              Search
            </Button>
          </form>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20">
              <Briefcase className="w-10 h-10 mb-3 mx-auto" />
              <h3 className="font-semibold mb-2">Multiple Portals</h3>
              <p className="text-sm text-white/80">Aggregated from LinkedIn, Indeed, Glassdoor & more</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20">
              <Users className="w-10 h-10 mb-3 mx-auto" />
              <h3 className="font-semibold mb-2">Student Focused</h3>
              <p className="text-sm text-white/80">Curated opportunities perfect for students</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20">
              <TrendingUp className="w-10 h-10 mb-3 mx-auto" />
              <h3 className="font-semibold mb-2">Daily Updates</h3>
              <p className="text-sm text-white/80">Fresh opportunities added every day</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
