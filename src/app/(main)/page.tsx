import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Button, Card, CardContent, Badge } from "@/components/ui";

// 宠物类型图标
const petIcons = {
  dog: "🐕",
  cat: "🐱",
  bird: "🐦",
  rabbit: "🐰",
  other: "🐾",
};

export default async function HomePage() {
  const supabase = await createClient();

  // 获取最新的可领养宠物
  const { data: featuredPets } = await supabase
    .from("pets")
    .select("id, name, species, breed, age_months, gender, images, city")
    .eq("status", "available")
    .order("created_at", { ascending: false })
    .limit(6);

  // 获取统计数据
  const { count: totalPets } = await supabase
    .from("pets")
    .select("*", { count: "exact", head: true })
    .eq("status", "available");

  const { count: totalAdoptions } = await supabase
    .from("pets")
    .select("*", { count: "exact", head: true })
    .eq("status", "adopted");

  const { count: totalStories } = await supabase
    .from("success_stories")
    .select("*", { count: "exact", head: true });

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 bg-gradient-to-br from-orange-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="container px-4 mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
              为毛孩子找一个
              <span className="text-primary"> 温暖的家</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
              每一个生命都值得被爱。在这里，您可以找到等待领养的可爱宠物，
              也可以帮助流浪动物找到新的家人。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
              <Link href="/pets">
                <Button size="lg" className="w-full sm:w-auto">
                  浏览宠物
                  <svg
                    className="ml-2 h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </Button>
              </Link>
              <Link href="/dashboard/my-pets/new">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  发布宠物
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 left-10 text-6xl opacity-20 animate-bounce">
          🐕
        </div>
        <div className="absolute bottom-20 right-10 text-6xl opacity-20 animate-bounce delay-500">
          🐱
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y bg-muted/30">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary">
                {totalPets || 0}+
              </div>
              <div className="text-sm text-muted-foreground mt-1">
                等待领养
              </div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-secondary">
                {totalAdoptions || 0}+
              </div>
              <div className="text-sm text-muted-foreground mt-1">
                成功领养
              </div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-accent">
                {totalStories || 0}+
              </div>
              <div className="text-sm text-muted-foreground mt-1">
                幸福故事
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Pets Section */}
      <section className="py-16 lg:py-24">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">等待领养的小可爱</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              这些可爱的毛孩子正在等待一个温暖的家，也许您就是他们一直在等的人
            </p>
          </div>

          {featuredPets && featuredPets.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredPets.map((pet) => (
                <Link key={pet.id} href={`/pets/${pet.id}`}>
                  <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <div className="aspect-square relative overflow-hidden bg-muted">
                      {pet.images && pet.images[0] ? (
                        <img
                          src={pet.images[0]}
                          alt={pet.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-6xl">
                          {petIcons[pet.species as keyof typeof petIcons] ||
                            petIcons.other}
                        </div>
                      )}
                      <Badge className="absolute top-3 right-3" variant="secondary">
                        {pet.species === "dog"
                          ? "狗狗"
                          : pet.species === "cat"
                          ? "猫咪"
                          : pet.species === "bird"
                          ? "鸟类"
                          : pet.species === "rabbit"
                          ? "兔子"
                          : "其他"}
                      </Badge>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
                        {pet.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {pet.breed} · {pet.gender === "male" ? "公" : "母"} ·{" "}
                        {pet.age_months < 12
                          ? `${pet.age_months}个月`
                          : `${Math.floor(pet.age_months / 12)}岁`}
                      </p>
                      {pet.city && (
                        <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                          <svg
                            className="h-3 w-3"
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
                          {pet.city}
                        </p>
                      )}
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <p className="text-6xl mb-4">🐾</p>
              <p>暂时没有可领养的宠物，请稍后再来看看~</p>
            </div>
          )}

          {featuredPets && featuredPets.length > 0 && (
            <div className="text-center mt-10">
              <Link href="/pets">
                <Button variant="outline" size="lg">
                  查看更多宠物
                </Button>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">如何领养</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              简单几步，让爱延续
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">1</span>
              </div>
              <h3 className="font-semibold mb-2">浏览宠物</h3>
              <p className="text-sm text-muted-foreground">
                查看等待领养的宠物信息，找到与您心灵相通的那一只
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">2</span>
              </div>
              <h3 className="font-semibold mb-2">提交申请</h3>
              <p className="text-sm text-muted-foreground">
                填写领养申请表，让发布者了解您的情况
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">3</span>
              </div>
              <h3 className="font-semibold mb-2">迎接新成员</h3>
              <p className="text-sm text-muted-foreground">
                申请通过后，与发布者联系，迎接您的新家人
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24">
        <div className="container px-4 mx-auto">
          <Card className="max-w-3xl mx-auto overflow-hidden">
            <div className="p-8 md:p-12 text-center bg-gradient-to-br from-primary/5 to-secondary/5">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                想要帮助更多毛孩子？
              </h2>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                如果您有需要寻找新家的宠物，欢迎在平台发布信息，
                帮助他们找到有爱的领养人
              </p>
              <Link href="/dashboard/my-pets/new">
                <Button size="lg">立即发布</Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
