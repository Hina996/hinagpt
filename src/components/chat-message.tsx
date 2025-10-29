import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { LoadingDots } from './loading-dots';

interface ChatMessageProps {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
}

export function ChatMessage({ content, isUser }: ChatMessageProps) {
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`rounded-lg px-4 py-2 max-w-[80%] ${
        isUser 
          ? 'bg-primary text-primary-foreground' 
          : 'bg-muted'
      }`}>
        {isUser ? (
          <p className="text-sm whitespace-pre-wrap">{content}</p>
        ) : (
          <div className="text-sm prose prose-sm max-w-none">
            {content ? (
              <ReactMarkdown 
                remarkPlugins={[remarkGfm]}
                components={{
                  // Custom styling for markdown elements
                  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => <p className="mb-2 last:mb-0" {...props}>{props.children}</p>,
                  code: (props: React.HTMLAttributes<HTMLElement> & { className?: string }) => {
                    const { children, className, ...rest } = props;
                    const isInline = !className;
                    return isInline ? (
                      <code className="bg-gray-200 px-1 py-0.5 rounded text-xs font-mono" {...rest}>
                        {children}
                      </code>
                    ) : (
                      <code className="block bg-gray-200 p-2 rounded text-xs font-mono overflow-x-auto" {...rest}>
                        {children}
                      </code>
                    );
                  },
                  pre: (props: React.HTMLAttributes<HTMLPreElement>) => (
                    <pre className="bg-gray-200 p-2 rounded text-xs font-mono overflow-x-auto mb-2" {...props}>
                      {props.children}
                    </pre>
                  ),
                  ul: (props: React.HTMLAttributes<HTMLUListElement>) => <ul className="list-disc list-inside mb-2" {...props}>{props.children}</ul>,
                  ol: (props: React.HTMLAttributes<HTMLOListElement>) => <ol className="list-decimal list-inside mb-2" {...props}>{props.children}</ol>,
                  li: (props: React.LiHTMLAttributes<HTMLLIElement>) => <li className="mb-1" {...props}>{props.children}</li>,
                  h1: (props: React.HTMLAttributes<HTMLHeadingElement>) => <h1 className="text-lg font-bold mb-2" {...props}>{props.children}</h1>,
                  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => <h2 className="text-base font-bold mb-2" {...props}>{props.children}</h2>,
                  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => <h3 className="text-sm font-bold mb-2" {...props}>{props.children}</h3>,
                  blockquote: (props: React.BlockquoteHTMLAttributes<HTMLElement>) => (
                    <blockquote className="border-l-4 border-gray-300 pl-4 italic mb-2" {...props}>
                      {props.children}
                    </blockquote>
                  ),
                  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
                    <a {...props} className="text-blue-600 underline" target="_blank" rel="noopener noreferrer">
                      {props.children}
                    </a>
                  ),
                }}
              >
                {content}
              </ReactMarkdown>
            ) : (
              <div className="flex items-center">
                <LoadingDots className="text-muted-foreground" />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}