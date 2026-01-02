import { Suspense } from "react";
import { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { PetCard } from "@/components/pets/pet-card";
import { PetFilters } from "@/components/pets/pet-filters";
import { Skeleton } from "@/components/ui";

export const metadata: Metadata = {
  title: "领养宠物 - 宠物领养平台",
  description: "浏览等待领养的可爱宠物，为它们找到温暖的家",
};

interface PetsPageProps {
  searchParams: Promise<{
    species?: string;
    gender?: string;
    age?: string;
    city?: string;
    search?: string;
    page?: string;
  }>;
}

async function PetsList({
  searchParams,
}: {
  searchParams: {
    species?: string;
    gender?: string;
    age?: string;
    city?: string;
    search?: string;
    page?: string;
  };
}) {
  const supabase = await createClient();
  const page = parseInt(searchParams.page || "1");
  const pageSize = 12;
  const offset = (page - 1) * pageSize;

  let query = supabase
    .from("pets")
    .select("id, name, species, breed, age_months, gender, images, city, status", {
      count: "exact",
    })
    .eq("status", "available")
    .order("created_at", { ascending: false })
    .range(offset, offset + pageSize - 1);

  // Apply filters
  if (searchParams.species) {
    query = query.eq("species", searchParams.species);
  }
  if (searchParams.gender) {
    query = query.eq("gender", searchParams.gender);
  }
  if (searchParams.city) {
    query = query.ilike("city", `%${searchParams.city}%`);
  }
  if (searchParams.search) {
    query = query.or(
      `name.ilike.%${searchParams.search}%,breed.ilike.%${searchParams.search}%`
    );
  }
  if (searchParams.age) {
    const [min, max] = searchParams.age.split("-").map(Number);
    if (max) {
      query = query.gte("age_months", min).lte("age_months", max);
    } else {
      query = query.gte("age_months", min);
    }
  }

  const { data: pets, count } = await query;
  const totalPages = Math.ceil((count || 0) / pageSize);

  if (!pets || pets.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-6xl mb-4">🔍</p>
        <h3 className="text-lg font-medium mb-2">没有找到符合条件的宠物</h3>
        <p className="text-muted-foreground">
          试试调整筛选条件，或者稍后再来看看
        </p>
      </div>
    );
  }

  return (
    <div>
      <p className="text-sm text-muted-foreground mb-4">
        共找到 {count} 只可爱的宠物
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {pets.map((pet) => (
          <PetCard key={pet.id} pet={pet} />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <a
              key={p}
              href={`/pets?${new URLSearchParams({
                ...searchParams,
                page: p.toString(),
              }).toString()}`}
              className={`px-4 py-2 rounded-lg border transition-colors ${
                p === page
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-accent"
              }`}
            >
              {p}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

function PetsListSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="rounded-lg border overflow-hidden">
          <Skeleton className="aspect-square" />
          <div className="p-4 space-y-2">
            <Skeleton className="h-6 w-2/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default async function PetsPage({ searchParams }: PetsPageProps) {
  const resolvedSearchParams = await searchParams;

  return (
    <div className="py-8 lg:py-12">
      <div className="container px-4 mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">领养宠物</h1>
          <p className="text-muted-foreground">
            浏览等待领养的可爱宠物，找到您的新家人
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="w-full lg:w-80 flex-shrink-0">
            <Suspense fallback={<Skeleton className="h-[500px]" />}>
              <PetFilters />
            </Suspense>
          </aside>

          {/* Pets Grid */}
          <div className="flex-1">
            <Suspense fallback={<PetsListSkeleton />}>
              <PetsList searchParams={resolvedSearchParams} />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}
