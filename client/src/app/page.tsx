import ArticlesSection from "@components/article-section"
import AIPromptSection from "@components/ai-prompt-section"
import ResizableLayout from "appcomponents/resizable-layout"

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
