import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface Job {
  title: string;
  company: string;
  location: string;
  job_type: string;
  category: string;
  description: string;
  requirements: string[];
  salary_range?: string;
  application_url: string;
  source_portal: string;
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    console.log('Starting job scraping process...');

    // In a real implementation, this would scrape from actual job portals
    // For now, this is a placeholder that demonstrates the structure
    // You would integrate with APIs like:
    // - LinkedIn Jobs API
    // - Indeed API  
    // - Glassdoor API
    // - GitHub Jobs API (deprecated but example)
    
    const sampleJobs: Job[] = [
      {
        title: "Machine Learning Intern",
        company: "AI Innovations",
        location: "Remote",
        job_type: "Internship",
        category: "Data Science",
        description: "Work on cutting-edge ML models and contribute to real-world AI applications. Perfect opportunity for students passionate about artificial intelligence.",
        requirements: ["Python", "TensorFlow", "Machine Learning Basics"],
        salary_range: "$30-40/hr",
        application_url: "https://example.com/apply/ml-intern",
        source_portal: "LinkedIn"
      },
      {
        title: "Web Developer Co-op",
        company: "StartupXYZ",
        location: "Seattle, WA",
        job_type: "Internship",
        category: "Engineering",
        description: "Join our team to build scalable web applications. Learn from experienced developers in an agile environment.",
        requirements: ["JavaScript", "React", "Node.js", "Git"],
        salary_range: "$25-35/hr",
        application_url: "https://example.com/apply/web-dev-coop",
        source_portal: "Indeed"
      }
    ];

    // Insert jobs into database
    const { data, error } = await supabase
      .from('jobs')
      .insert(sampleJobs)
      .select();

    if (error) {
      console.error('Error inserting jobs:', error);
      throw error;
    }

    console.log(`Successfully scraped and inserted ${data?.length || 0} jobs`);

    return new Response(
      JSON.stringify({
        success: true,
        message: `Scraped ${data?.length || 0} jobs successfully`,
        jobs: data
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );

  } catch (error) {
    console.error('Error in scrape-jobs function:', error);
    
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    
    return new Response(
      JSON.stringify({
        success: false,
        error: errorMessage
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      }
    );
  }
});
