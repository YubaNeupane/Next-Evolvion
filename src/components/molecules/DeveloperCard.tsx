import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, DollarSign, Clock } from "lucide-react";

interface DeveloperCardProps {
  id: string;
  name: string;
  avatar?: string;
  bio: string;
  techStack: string[];
  experienceYears: number;
  hourlyRate: number;
  location: string;
  availabilityStatus: string;
  rating: number;
}

export function DeveloperCard({
  id,
  name,
  avatar,
  bio,
  techStack,
  experienceYears,
  hourlyRate,
  location,
  availabilityStatus,
  rating,
}: DeveloperCardProps) {
  return (
    <Card className="h-full hover:shadow-lg transition-shadow">
      <CardHeader className="text-center">
        <Avatar className="w-16 h-16 mx-auto mb-4">
          <AvatarImage src={avatar} alt={name} />
          <AvatarFallback>
            {name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </AvatarFallback>
        </Avatar>
        <h3 className="font-semibold text-lg">{name}</h3>
        <div className="flex items-center justify-center space-x-1 text-sm text-muted-foreground">
          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
          <span>{rating.toFixed(1)}</span>
          <span>•</span>
          <span>{experienceYears} years exp</span>
        </div>
        <div className="flex items-center justify-center space-x-1 text-sm text-muted-foreground">
          <DollarSign className="h-4 w-4" />
          <span>${hourlyRate}/hr</span>
          <span>•</span>
          <span>{location}</span>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-3">{bio}</p>
        <div className="flex flex-wrap gap-1 mb-4">
          {techStack.slice(0, 4).map((tech) => (
            <Badge key={tech} variant="secondary" className="text-xs">
              {tech}
            </Badge>
          ))}
          {techStack.length > 4 && (
            <Badge variant="outline" className="text-xs">
              +{techStack.length - 4} more
            </Badge>
          )}
        </div>
        <div className="flex items-center justify-center">
          <Badge
            variant={
              availabilityStatus === "Available" ? "default" : "secondary"
            }
            className="text-xs"
          >
            <Clock className="h-3 w-3 mr-1" />
            {availabilityStatus}
          </Badge>
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full">
          <Link href={`/developers/${id}`}>View Profile</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
