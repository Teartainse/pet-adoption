"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button, Input, Label } from "@/components/ui";

const speciesOptions = [
  { value: "", label: "全部" },
  { value: "dog", label: "狗狗" },
  { value: "cat", label: "猫咪" },
  { value: "bird", label: "鸟类" },
  { value: "rabbit", label: "兔子" },
  { value: "other", label: "其他" },
];

const genderOptions = [
  { value: "", label: "全部" },
  { value: "male", label: "公" },
  { value: "female", label: "母" },
];

const ageOptions = [
  { value: "", label: "全部年龄" },
  { value: "0-6", label: "6个月以下" },
  { value: "6-12", label: "6-12个月" },
  { value: "12-36", label: "1-3岁" },
  { value: "36+", label: "3岁以上" },
];

export function PetFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [filters, setFilters] = React.useState({
    species: searchParams.get("species") || "",
    gender: searchParams.get("gender") || "",
    age: searchParams.get("age") || "",
    city: searchParams.get("city") || "",
    search: searchParams.get("search") || "",
  });

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const applyFilters = () => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    router.push(`/pets?${params.toString()}`);
  };

  const clearFilters = () => {
    setFilters({
      species: "",
      gender: "",
      age: "",
      city: "",
      search: "",
    });
    router.push("/pets");
  };

  const hasActiveFilters = Object.values(filters).some((v) => v);

  return (
    <div className="bg-card border rounded-lg p-4 md:p-6 space-y-4">
      {/* Search */}
      <div>
        <Label htmlFor="search" className="text-sm font-medium">
          搜索
        </Label>
        <Input
          id="search"
          placeholder="搜索宠物名称、品种..."
          value={filters.search}
          onChange={(e) => handleFilterChange("search", e.target.value)}
          className="mt-1.5"
        />
      </div>

      {/* Species */}
      <div>
        <Label className="text-sm font-medium">宠物类型</Label>
        <div className="flex flex-wrap gap-2 mt-1.5">
          {speciesOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => handleFilterChange("species", option.value)}
              className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${
                filters.species === option.value
                  ? "bg-primary text-primary-foreground border-primary"
                  : "hover:bg-accent"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Gender */}
      <div>
        <Label className="text-sm font-medium">性别</Label>
        <div className="flex flex-wrap gap-2 mt-1.5">
          {genderOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => handleFilterChange("gender", option.value)}
              className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${
                filters.gender === option.value
                  ? "bg-primary text-primary-foreground border-primary"
                  : "hover:bg-accent"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Age */}
      <div>
        <Label className="text-sm font-medium">年龄</Label>
        <div className="flex flex-wrap gap-2 mt-1.5">
          {ageOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => handleFilterChange("age", option.value)}
              className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${
                filters.age === option.value
                  ? "bg-primary text-primary-foreground border-primary"
                  : "hover:bg-accent"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* City */}
      <div>
        <Label htmlFor="city" className="text-sm font-medium">
          城市
        </Label>
        <Input
          id="city"
          placeholder="输入城市名称"
          value={filters.city}
          onChange={(e) => handleFilterChange("city", e.target.value)}
          className="mt-1.5"
        />
      </div>

      {/* Actions */}
      <div className="flex gap-2 pt-2">
        <Button onClick={applyFilters} className="flex-1">
          应用筛选
        </Button>
        {hasActiveFilters && (
          <Button variant="outline" onClick={clearFilters}>
            清除
          </Button>
        )}
      </div>
    </div>
  );
}
