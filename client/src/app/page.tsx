import ArticlesSection from "@components/articles-section"
import AIPromptSection from "@components/ai-prompt-section"
import ResizableLayout from "@components/resizable-layout"

export default function Page() {
  return (
    <div className="h-screen w-full overflow-hidden">
      <ResizableLayout>
        <ArticlesSection />
        <AIPromptSection />
      </ResizableLayout>
    </div>
  )
}
