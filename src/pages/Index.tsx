import { Layout } from "@/components/Layout";
import { RecordingInterface } from "@/components/RecordingInterface";

const Index = () => {
  return (
    <Layout currentPage="record">
      <div className="space-y-8">
        {/* Hero Section */}
        <div className="text-center space-y-6">
          <h1 className="text-5xl font-bold gradient-text">
            Record. Transcribe. Summarize.
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Transform your meetings and conversations into actionable insights with AI-powered transcription and summarization.
          </p>
        </div>

        {/* Recording Interface */}
        <RecordingInterface />
      </div>
    </Layout>
  );
};

export default Index;
