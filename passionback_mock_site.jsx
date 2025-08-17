import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Search } from "lucide-react";

export default function PassionBackMock() {
  const [projects, setProjects] = useState([
    {
      title: "Indie Band Album Recording",
      description: "Help fund the debut album for a rising indie folk band.",
      fundingGoal: "$20,000",
      funded: "$8,500",
      revenueShare: "5% streaming royalties for 2 years"
    },
    {
      title: "Short Film: Lunar Dreams",
      description: "Sci-fi short film festival entry from an emerging filmmaker.",
      fundingGoal: "$15,000",
      funded: "$10,200",
      revenueShare: "10% of festival prize money & streaming revenue"
    },
    {
      title: "Local Theater Revival",
      description: "Revive a community theater production of a classic musical.",
      fundingGoal: "$12,000",
      funded: "$3,400",
      revenueShare: "8% of ticket sales for the season"
    }
  ]);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Header */}
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-purple-700">PassionBack</h1>
        <nav className="space-x-4">
          <Button variant="ghost">Discover</Button>
          <Button variant="ghost">How It Works</Button>
          <Button variant="ghost">Sign In</Button>
          <Button>Get Started</Button>
        </nav>
      </header>

      {/* Search */}
      <div className="flex gap-2 mb-6">
        <Input placeholder="Search projects..." className="flex-1" />
        <Button><Search className="w-4 h-4" /></Button>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="discover">
        <TabsList>
          <TabsTrigger value="discover">Discover</TabsTrigger>
          <TabsTrigger value="create">Create Project</TabsTrigger>
        </TabsList>

        {/* Discover Tab */}
        <TabsContent value="discover">
          <div className="grid md:grid-cols-3 gap-6 mt-6">
            {projects.map((project, idx) => (
              <Card key={idx} className="rounded-2xl shadow-lg">
                <CardContent className="p-4">
                  <h2 className="text-xl font-bold mb-2">{project.title}</h2>
                  <p className="text-sm text-gray-600 mb-4">{project.description}</p>
                  <p><strong>Goal:</strong> {project.fundingGoal}</p>
                  <p><strong>Funded:</strong> {project.funded}</p>
                  <p><strong>Revenue Share:</strong> {project.revenueShare}</p>
                  <Button className="mt-4 w-full">Invest</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Create Project Tab */}
        <TabsContent value="create">
          <div className="max-w-lg mx-auto mt-6 space-y-4">
            <Input placeholder="Project Title" />
            <Textarea placeholder="Describe your project..." />
            <Input placeholder="Funding Goal (e.g. $10,000)" />
            <Input placeholder="Revenue Share Terms" />
            <Button className="w-full">Submit Project</Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
