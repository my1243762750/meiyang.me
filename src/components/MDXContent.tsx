import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"

export default function MDXContent({ content }: { content: string }) {
  return (
    <div className="site-prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => <h2>{children}</h2>,
          table: ({ children }) => (
            <div className="site-table-scroll"><table>{children}</table></div>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
