import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MapPin, Clock } from "lucide-react";

interface JobCardProps {
  id: string;
  title: string;
  shortDescription: string;
  location: string;
  employmentType: string;
  tags: string[];
  datePosted: string;
}

export function JobCard({
  id,
  title,
  shortDescription,
  location,
  employmentType,
  tags,
  datePosted,
}: JobCardProps) {
  return (
    <Card className="h-full hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg">{title}</CardTitle>
          <Badge variant="secondary">{employmentType}</Badge>
        </div>
        <div className="flex items-center text-muted-foreground text-sm">
          <MapPin className="h-4 w-4 mr-1" />
          {location}
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground mb-4">{shortDescription}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag) => (
            <Badge key={tag} variant="outline">
              {tag}
            </Badge>
          ))}
        </div>
        <div className="flex items-center text-muted-foreground text-sm">
          <Clock className="h-4 w-4 mr-1" />
          Posted {new Date(datePosted).toLocaleDateString()}
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full">
          <Link href={`/careers/${id}`}>Apply Now</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
