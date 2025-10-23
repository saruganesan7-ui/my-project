import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Briefcase, DollarSign, ExternalLink, Clock, Building2 } from "lucide-react";
import { Job } from "./JobCard";
import { formatDistanceToNow } from "date-fns";
import { Separator } from "@/components/ui/separator";

interface JobDetailModalProps {
  job: Job | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const JobDetailModal = ({ job, open, onOpenChange }: JobDetailModalProps) => {
  if (!job) return null;

  const timeAgo = formatDistanceToNow(new Date(job.posted_date), { addSuffix: true });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <DialogTitle className="text-2xl mb-2">{job.title}</DialogTitle>
              <DialogDescription className="text-base flex items-center gap-2">
                <Building2 className="w-4 h-4" />
                {job.company}
              </DialogDescription>
            </div>
            <Badge className="shrink-0">{job.source_portal}</Badge>
          </div>
        </DialogHeader>

        <div className="space-y-6 pt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="w-4 h-4 text-primary" />
              <span>{job.location}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Briefcase className="w-4 h-4 text-primary" />
              <span>{job.job_type}</span>
            </div>
            {job.salary_range && (
              <div className="flex items-center gap-2 text-sm">
                <DollarSign className="w-4 h-4 text-primary" />
                <span className="font-medium">{job.salary_range}</span>
              </div>
            )}
            <div className="flex items-center gap-2 text-sm">
              <Clock className="w-4 h-4 text-primary" />
              <span>{timeAgo}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="secondary">{job.category}</Badge>
            <Badge variant="outline">{job.job_type}</Badge>
          </div>

          <Separator />

          <div>
            <h3 className="font-semibold text-lg mb-3">Job Description</h3>
            <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
              {job.description}
            </p>
          </div>

          {job.requirements.length > 0 && (
            <>
              <Separator />
              <div>
                <h3 className="font-semibold text-lg mb-3">Requirements & Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {job.requirements.map((req, idx) => (
                    <Badge key={idx} variant="outline" className="text-sm py-1.5 px-3">
                      {req}
                    </Badge>
                  ))}
                </div>
              </div>
            </>
          )}

          <Separator />

          <div className="flex gap-3">
            <Button 
              size="lg" 
              className="flex-1 shadow-glow"
              onClick={() => window.open(job.application_url, '_blank')}
            >
              Apply Now
              <ExternalLink className="w-4 h-4 ml-2" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => {
                navigator.clipboard.writeText(job.application_url);
              }}
            >
              Copy Link
            </Button>
          </div>

          <p className="text-xs text-muted-foreground text-center">
            This job was found on {job.source_portal}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};
