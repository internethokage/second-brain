import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { codeToHtml } from 'shiki'

interface CodeBlockProps {
  className?: string
  children?: React.ReactNode
}

async function CodeBlock({ className, children }: CodeBlockProps) {
  const lang = className?.replace('language-', '') || 'text'
  const code = String(children).trim()

  try {
    const html = await codeToHtml(code, {
      lang,
      theme: 'github-dark',
    })
    return (
      <div
        className="shiki-wrapper"
        dangerouslySetInnerHTML={{ __html: html }}
        style={{ margin: '1.25rem 0' }}
      />
    )
  } catch {
    // Fallback for unknown languages
    return (
      <pre className="shiki">
        <code>{code}</code>
      </pre>
    )
  }
}

interface MarkdownRendererProps {
  content: string
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <div className="prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          code({ className, children, ...props }) {
            const isBlock = className?.startsWith('language-')
            if (isBlock) {
              return <CodeBlock className={className}>{children}</CodeBlock>
            }
            return (
              <code className={className} {...props}>
                {children}
              </code>
            )
          },
          // Open external links in new tab
          a({ href, children, ...props }) {
            const isExternal = href?.startsWith('http')
            return (
              <a
                href={href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                {...props}
              >
                {children}
              </a>
            )
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
