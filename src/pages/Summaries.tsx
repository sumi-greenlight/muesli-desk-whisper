import { Layout } from "@/components/Layout";
import { SummaryCard } from "@/components/SummaryCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Search, Filter, FileText } from "lucide-react";

const mockSummaries = [
  {
    id: "1",
    title: "Weekly Team Standup",
    summary: "Team discussed progress on Q4 initiatives. Sarah reported completion of the user authentication module, while Mike is working on the payment integration. Key decisions: move the product launch to early December, allocate additional resources to testing phase. Action items: Schedule security audit, prepare demo for stakeholders, update project timeline.",
    date: new Date("2024-01-15"),
    duration: "45 min",
    tags: ["Team Meeting", "Q4 Planning", "Product Launch"]
  },
  {
    id: "2", 
    title: "Client Discovery Call - Acme Corp",
    summary: "Initial discovery call with Acme Corp to understand their enterprise needs. They're looking for a solution to streamline their content management workflow. Budget: $50k-75k, timeline: 3-4 months. Key requirements: integration with existing CRM, bulk content processing, advanced analytics dashboard. Next steps: prepare technical proposal, schedule follow-up demo.",
    date: new Date("2024-01-14"),
    duration: "32 min",
    tags: ["Sales", "Discovery", "Enterprise"]
  },
  {
    id: "3",
    title: "Product Strategy Session",
    summary: "Deep dive into product roadmap for 2024. Discussed user feedback from recent surveys, market positioning against competitors. Key insights: users want better mobile experience, integration capabilities are crucial for enterprise sales. Priorities: mobile app development, API improvements, enhanced analytics. Timeline: Q1 focus on mobile, Q2 for integrations.",
    date: new Date("2024-01-12"),
    duration: "78 min",
    tags: ["Strategy", "Product", "Roadmap"]
  }
];

const Summaries = () => {
  return (
    <Layout currentPage="summaries">
      <div className="space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold gradient-text">Your Summaries</h1>
          <p className="text-xl text-muted-foreground">
            All your meeting summaries in one place
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="p-6 glass">
          <div className="flex gap-4 items-center">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search summaries..." 
                className="pl-10 bg-background/50"
              />
            </div>
            <Button variant="outline" className="gap-2">
              <Filter className="w-4 h-4" />
              Filter
            </Button>
          </div>
        </Card>

        {/* Summaries List */}
        {mockSummaries.length > 0 ? (
          <div className="space-y-6">
            {mockSummaries.map((summary) => (
              <SummaryCard key={summary.id} {...summary} />
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center glass">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto">
                <FileText className="w-8 h-8 text-muted-foreground" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">No summaries yet</h3>
                <p className="text-muted-foreground">
                  Start recording to see your summaries here
                </p>
              </div>
              <Button variant="default" className="mt-4">
                Start Recording
              </Button>
            </div>
          </Card>
        )}
      </div>
    </Layout>
  );
};

export default Summaries;