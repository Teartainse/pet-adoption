import Link from "next/link";
import { Card, CardContent, Badge } from "@/components/ui";

interface Pet {
  id: string;
  name: string;
  species: string;
  breed: string;
  age_months: number;
  gender: string;
  images: string[] | null;
  city?: string;
  status: string;
}

interface PetCardProps {
  pet: Pet;
}

const petIcons: Record<string, string> = {
  dog: "🐕",
  cat: "🐱",
  bird: "🐦",
  rabbit: "🐰",
  other: "🐾",
};

const speciesLabels: Record<string, string> = {
  dog: "狗狗",
  cat: "猫咪",
  bird: "鸟类",
  rabbit: "兔子",
  other: "其他",
};

export function PetCard({ pet }: PetCardProps) {
  const ageDisplay =
    pet.age_months < 12
      ? `${pet.age_months}个月`
      : `${Math.floor(pet.age_months / 12)}岁`;

  return (
    <Link href={`/pets/${pet.id}`}>
      <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 h-full">
        <div className="aspect-square relative overflow-hidden bg-muted">
          {pet.images && pet.images[0] ? (
            <img
              src={pet.images[0]}
              alt={pet.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-6xl bg-gradient-to-br from-muted to-muted/50">
              {petIcons[pet.species] || petIcons.other}
            </div>
          )}
          <Badge className="absolute top-3 right-3" variant="secondary">
            {speciesLabels[pet.species] || "其他"}
          </Badge>
          {pet.status === "pending" && (
            <Badge className="absolute top-3 left-3" variant="warning">
              审核中
            </Badge>
          )}
        </div>
        <CardContent className="p-4">
          <h3 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors truncate">
            {pet.name}
          </h3>
          <p className="text-sm text-muted-foreground">
            {pet.breed} · {pet.gender === "male" ? "公" : "母"} · {ageDisplay}
          </p>
          {pet.city && (
            <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
              <svg
                className="h-3 w-3 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span className="truncate">{pet.city}</span>
            </p>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}
