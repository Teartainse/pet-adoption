"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Button, Input, Label } from "@/components/ui";
import { createPet, updatePet } from "@/app/dashboard/my-pets/actions";
import type { Pet } from "@/types";

interface PetFormProps {
  pet?: Pet;
}

export function PetForm({ pet }: PetFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setError(null);

    const formData = new FormData(event.currentTarget);

    const result = pet
      ? await updatePet(pet.id, formData)
      : await createPet(formData);

    setIsLoading(false);

    if (result.error) {
      setError(result.error);
    } else {
      // 先刷新数据，再跳转到我的宠物页面
      router.refresh();
      router.push("/dashboard/my-pets");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">宠物名字 *</Label>
          <Input
            id="name"
            name="name"
            required
            defaultValue={pet?.name || ""}
            placeholder="请输入宠物名字"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="species">宠物类型 *</Label>
          <select
            id="species"
            name="species"
            required
            defaultValue={pet?.species || ""}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <option value="">请选择</option>
            <option value="dog">狗狗</option>
            <option value="cat">猫咪</option>
            <option value="bird">鸟类</option>
            <option value="rabbit">兔子</option>
            <option value="other">其他</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="breed">品种</Label>
          <Input
            id="breed"
            name="breed"
            defaultValue={pet?.breed || ""}
            placeholder="如：金毛、英短..."
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="gender">性别</Label>
          <select
            id="gender"
            name="gender"
            defaultValue={pet?.gender || ""}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <option value="">未知</option>
            <option value="male">公</option>
            <option value="female">母</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="age_years">年龄（岁）</Label>
          <Input
            id="age_years"
            name="age_years"
            type="number"
            min="0"
            max="30"
            defaultValue={pet?.age_years || ""}
            placeholder="0"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="age_months">年龄（月）</Label>
          <Input
            id="age_months"
            name="age_months"
            type="number"
            min="0"
            max="11"
            defaultValue={pet?.age_months || ""}
            placeholder="0"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="weight">体重（kg）</Label>
          <Input
            id="weight"
            name="weight"
            type="number"
            min="0"
            step="0.1"
            defaultValue={pet?.weight || ""}
            placeholder="0"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="color">毛色</Label>
          <Input
            id="color"
            name="color"
            defaultValue={pet?.color || ""}
            placeholder="如：黄色、白色..."
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="size">体型</Label>
          <select
            id="size"
            name="size"
            defaultValue={pet?.size || ""}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <option value="">未知</option>
            <option value="small">小型</option>
            <option value="medium">中型</option>
            <option value="large">大型</option>
          </select>
        </div>
      </div>

      {/* Health Info */}
      <div className="space-y-4">
        <h3 className="font-medium">健康信息</h3>
        <div className="flex flex-wrap gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              name="is_vaccinated"
              defaultChecked={pet?.is_vaccinated || false}
              className="h-4 w-4"
            />
            <span>已打疫苗</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              name="is_neutered"
              defaultChecked={pet?.is_neutered || false}
              className="h-4 w-4"
            />
            <span>已绝育</span>
          </label>
        </div>
        <div className="space-y-2">
          <Label htmlFor="health_status">健康状况</Label>
          <Input
            id="health_status"
            name="health_status"
            defaultValue={pet?.health_status || ""}
            placeholder="描述宠物的健康状况"
          />
        </div>
      </div>

      {/* Location */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="city">所在城市</Label>
          <Input
            id="city"
            name="city"
            defaultValue={pet?.city || ""}
            placeholder="如：北京、上海..."
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="district">区/县</Label>
          <Input
            id="district"
            name="district"
            defaultValue={pet?.district || ""}
            placeholder="如：朝阳区..."
          />
        </div>
      </div>

      {/* Description */}
      <div className="space-y-2">
        <Label htmlFor="description">宠物介绍</Label>
        <textarea
          id="description"
          name="description"
          rows={4}
          defaultValue={pet?.description || ""}
          placeholder="描述宠物的性格、习惯、特点等..."
          className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        />
      </div>

      {/* Adoption Info */}
      <div className="space-y-2">
        <Label htmlFor="adoption_requirements">领养要求</Label>
        <textarea
          id="adoption_requirements"
          name="adoption_requirements"
          rows={3}
          defaultValue={pet?.adoption_requirements || ""}
          placeholder="对领养人的要求，如：有养宠经验、定期回访等..."
          className="flex min-h-[60px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="adoption_fee">领养费用（元）</Label>
        <Input
          id="adoption_fee"
          name="adoption_fee"
          type="number"
          min="0"
          defaultValue={pet?.adoption_fee || ""}
          placeholder="0表示免费领养"
        />
        <p className="text-xs text-muted-foreground">
          费用仅用于补贴疫苗、绝育等医疗费用
        </p>
      </div>

      {/* Images URL (simplified) */}
      <div className="space-y-2">
        <Label htmlFor="image_url">图片链接</Label>
        <Input
          id="image_url"
          name="image_url"
          type="url"
          defaultValue={pet?.images?.[0] || ""}
          placeholder="输入图片URL（暂不支持上传）"
        />
        <p className="text-xs text-muted-foreground">
          可以使用图床上传图片后粘贴链接
        </p>
      </div>

      {error && (
        <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
          {error}
        </div>
      )}

      <div className="flex gap-4">
        <Button type="submit" loading={isLoading}>
          {pet ? "保存修改" : "发布宠物"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
        >
          取消
        </Button>
      </div>
    </form>
  );
}
