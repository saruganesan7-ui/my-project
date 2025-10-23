-- Create jobs table
CREATE TABLE public.jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  company TEXT NOT NULL,
  location TEXT NOT NULL,
  job_type TEXT NOT NULL,
  category TEXT NOT NULL,
  description TEXT NOT NULL,
  requirements TEXT[] DEFAULT '{}',
  salary_range TEXT,
  application_url TEXT NOT NULL,
  source_portal TEXT NOT NULL,
  is_student_friendly BOOLEAN DEFAULT true,
  posted_date TIMESTAMP WITH TIME ZONE DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.jobs ENABLE ROW LEVEL SECURITY;

-- Public read access policy
CREATE POLICY "Jobs are viewable by everyone"
  ON public.jobs
  FOR SELECT
  USING (true);

-- Create index for better search performance
CREATE INDEX idx_jobs_title ON public.jobs(title);
CREATE INDEX idx_jobs_company ON public.jobs(company);
CREATE INDEX idx_jobs_location ON public.jobs(location);
CREATE INDEX idx_jobs_category ON public.jobs(category);
CREATE INDEX idx_jobs_posted_date ON public.jobs(posted_date DESC);

-- Insert sample student-friendly jobs
INSERT INTO public.jobs (title, company, location, job_type, category, description, requirements, salary_range, application_url, source_portal)
VALUES 
  ('Frontend Developer Intern', 'TechStart Inc', 'Remote', 'Internship', 'Engineering', 'Join our team to build amazing web applications using React and modern technologies.', ARRAY['React', 'JavaScript', 'CSS'], '$20-30/hr', 'https://example.com/apply/1', 'LinkedIn'),
  ('UX Design Intern', 'Creative Co', 'New York, NY', 'Internship', 'Design', 'Work with our design team to create beautiful user experiences.', ARRAY['Figma', 'Adobe XD', 'User Research'], '$18-25/hr', 'https://example.com/apply/2', 'Indeed'),
  ('Marketing Assistant', 'Growth Labs', 'San Francisco, CA', 'Part-time', 'Marketing', 'Help us grow our brand through social media and content marketing.', ARRAY['Social Media', 'Content Writing', 'Analytics'], '$22-28/hr', 'https://example.com/apply/3', 'Glassdoor'),
  ('Data Analyst Intern', 'DataCorp', 'Remote', 'Internship', 'Data Science', 'Analyze data and create insights for business decisions.', ARRAY['Python', 'SQL', 'Excel'], '$25-35/hr', 'https://example.com/apply/4', 'LinkedIn'),
  ('Customer Support Rep', 'HelpDesk Pro', 'Austin, TX', 'Part-time', 'Customer Service', 'Provide excellent customer support via email and chat.', ARRAY['Communication', 'Problem Solving'], '$15-20/hr', 'https://example.com/apply/5', 'Indeed'),
  ('Content Writer', 'Media House', 'Remote', 'Freelance', 'Writing', 'Create engaging blog posts and articles on various topics.', ARRAY['Writing', 'Research', 'SEO'], '$25-40/hr', 'https://example.com/apply/6', 'Upwork'),
  ('Software Engineering Intern', 'CodeBase', 'Boston, MA', 'Internship', 'Engineering', 'Contribute to open-source projects and learn from senior engineers.', ARRAY['Git', 'Python', 'JavaScript'], '$28-35/hr', 'https://example.com/apply/7', 'GitHub'),
  ('Social Media Manager', 'Influencer Hub', 'Los Angeles, CA', 'Part-time', 'Marketing', 'Manage social media accounts and create engaging content.', ARRAY['Instagram', 'TikTok', 'Content Creation'], '$20-30/hr', 'https://example.com/apply/8', 'LinkedIn'),
  ('Research Assistant', 'University Lab', 'Chicago, IL', 'Part-time', 'Research', 'Assist with research projects in computer science.', ARRAY['Research', 'Data Analysis', 'Documentation'], '$18-25/hr', 'https://example.com/apply/9', 'University Portal'),
  ('Graphic Designer', 'Brand Studio', 'Remote', 'Freelance', 'Design', 'Design marketing materials and brand assets.', ARRAY['Photoshop', 'Illustrator', 'Branding'], '$30-50/hr', 'https://example.com/apply/10', 'Behance');