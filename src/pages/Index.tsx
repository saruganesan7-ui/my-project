import { useState, useEffect } from "react";
import { Hero } from "@/components/Hero";
import { JobCard, Job } from "@/components/JobCard";
import { JobFilters, Filters } from "@/components/JobFilters";
import { JobDetailModal } from "@/components/JobDetailModal";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/components/ui/use-toast";
import { Loader2 } from "lucide-react";

const Index = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  const [filters, setFilters] = useState<Filters>({
    search: "",
    jobType: "all",
    location: "all",
    category: "all",
  });

  useEffect(() => {
    fetchJobs();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [filters, jobs]);

  const fetchJobs = async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from("jobs")
        .select("*")
        .order("posted_date", { ascending: false });

      if (error) throw error;

      setJobs(data || []);
    } catch (error: any) {
      toast({
        title: "Error loading jobs",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...jobs];

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(
        (job) =>
          job.title.toLowerCase().includes(searchLower) ||
          job.company.toLowerCase().includes(searchLower) ||
          job.description.toLowerCase().includes(searchLower)
      );
    }

    if (filters.jobType !== "all") {
      filtered = filtered.filter((job) => job.job_type === filters.jobType);
    }

    if (filters.location !== "all") {
      filtered = filtered.filter((job) => job.location === filters.location);
    }

    if (filters.category !== "all") {
      filtered = filtered.filter((job) => job.category === filters.category);
    }

    setFilteredJobs(filtered);
  };

  const handleJobClick = (job: Job) => {
    setSelectedJob(job);
    setIsModalOpen(true);
  };

  const handleHeroSearch = (query: string) => {
    setFilters({ ...filters, search: query });
    // Scroll to results
    document.getElementById("jobs-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen">
      <Hero onSearch={handleHeroSearch} />

      <section id="jobs-section" className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1">
            <div className="sticky top-4">
              <JobFilters filters={filters} onFilterChange={setFilters} />
            </div>
          </aside>

          <main className="lg:col-span-3">
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2">
                {filteredJobs.length} Opportunities Found
              </h2>
              <p className="text-muted-foreground">
                Browse through student-friendly job opportunities from multiple portals
              </p>
            </div>

            {isLoading ? (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : filteredJobs.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-xl text-muted-foreground mb-2">No jobs found</p>
                <p className="text-sm text-muted-foreground">
                  Try adjusting your filters to see more results
                </p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {filteredJobs.map((job) => (
                  <JobCard key={job.id} job={job} onClick={handleJobClick} />
                ))}
              </div>
            )}
          </main>
        </div>
      </section>

      <JobDetailModal job={selectedJob} open={isModalOpen} onOpenChange={setIsModalOpen} />
    </div>
  );
};

export default Index;
