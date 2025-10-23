import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Briefcase, DollarSign, ExternalLink, Clock } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export interface Job {
  id: string;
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
  posted_date: string;
}

interface JobCardProps {
  job: Job;
  onClick: (job: Job) => void;
}

export const JobCard = ({ job, onClick }: JobCardProps) => {
  const timeAgo = formatDistanceToNow(new Date(job.posted_date), { addSuffix: true });

  return (
    <Card className="hover:shadow-md transition-all duration-300 cursor-pointer group border-border/50 bg-card" onClick={() => onClick(job)}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h3 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
              {job.title}
            </h3>
            <p className="text-muted-foreground font-medium">{job.company}</p>
          </div>
          <Badge variant="secondary" className="shrink-0">
            {job.source_portal}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="pb-4">
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-4 h-4 shrink-0" />
            <span>{job.location}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Briefcase className="w-4 h-4 shrink-0" />
            <span>{job.job_type}</span>
            <Badge variant="outline" className="ml-2">
              {job.category}
            </Badge>
          </div>
          {job.salary_range && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <DollarSign className="w-4 h-4 shrink-0" />
              <span className="font-medium text-foreground">{job.salary_range}</span>
            </div>
          )}
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="w-4 h-4 shrink-0" />
            <span className="text-xs">{timeAgo}</span>
          </div>
        </div>

        <p className="text-sm text-muted-foreground mt-4 line-clamp-2">
          {job.description}
        </p>

        {job.requirements.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {job.requirements.slice(0, 3).map((req, idx) => (
              <Badge key={idx} variant="outline" className="text-xs">
                {req}
              </Badge>
            ))}
            {job.requirements.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{job.requirements.length - 3} more
              </Badge>
            )}
          </div>
        )}
      </CardContent>

      <CardFooter>
        <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
          View Details
          <ExternalLink className="w-4 h-4 ml-2" />
        </Button>
      </CardFooter>
    </Card>
  );
};
