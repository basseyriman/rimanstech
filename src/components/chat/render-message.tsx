import Link from "next/link";
import type { ReactNode } from "react";

const LINK_CLASS = "text-gold underline-offset-2 hover:underline";

const INLINE =
  /(\*\*[^*]+?\*\*|\*[^*\n]+?\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\)|\/ai-quest|\/research(?:\/[a-z0-9-]+)?|\/services(?:\/[a-z0-9-]+)?|\/products(?:\/[a-z0-9-]+)?|\/work|\/contact(?:\?[^\s.,;:!?)]+)?|\/about|\/start-a-project|https?:\/\/[^\s.,;:!?)]+|[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})/gi;

const LIST_ITEM = /^\s*(?:[-*]|\d+[.)])\s+/;
const ORDERED_ITEM = /^\s*\d+[.)]\s+/;

function linkNode(token: string, key: number): ReactNode {
  if (token.includes("@") && !token.startsWith("http") && !token.startsWith("/")) {
    return (
      <a key={key} href={`mailto:${token}`} className={LINK_CLASS}>
        {token}
      </a>
    );
  }
  if (token.startsWith("http")) {
    return (
      <a
        key={key}
        href={token}
        target="_blank"
        rel="noopener noreferrer"
        className={LINK_CLASS}
      >
        {token}
      </a>
    );
  }
  return (
    <Link key={key} href={token} className={LINK_CLASS}>
      {token}
    </Link>
  );
}

function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  const pattern = new RegExp(INLINE.source, INLINE.flags);

  while ((match = pattern.exec(text))) {
    if (match.index > last) {
      nodes.push(text.slice(last, match.index));
    }

    const token = match[0];
    if (token.startsWith("**") && token.endsWith("**")) {
      nodes.push(
        <strong key={key++} className="font-medium text-fg">
          {renderInline(token.slice(2, -2))}
        </strong>,
      );
    } else if (token.startsWith("*") && token.endsWith("*")) {
      nodes.push(
        <em key={key++} className="italic">
          {renderInline(token.slice(1, -1))}
        </em>,
      );
    } else if (token.startsWith("`") && token.endsWith("`")) {
      nodes.push(
        <code key={key++} className="text-[0.92em] text-gold">
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith("[")) {
      const labeled = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (labeled) {
        const href = labeled[2];
        const label = labeled[1];
        if (href.startsWith("http")) {
          nodes.push(
            <a
              key={key++}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={LINK_CLASS}
            >
              {label}
            </a>,
          );
        } else {
          nodes.push(
            <Link key={key++} href={href} className={LINK_CLASS}>
              {label}
            </Link>,
          );
        }
      } else {
        nodes.push(token);
      }
    } else {
      nodes.push(linkNode(token, key++));
    }

    last = match.index + token.length;
  }

  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function stripListMarker(line: string) {
  return line.replace(LIST_ITEM, "");
}

export function renderAssistantMarkdown(text: string) {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  let block = 0;

  while (i < lines.length) {
    if (!lines[i].trim()) {
      i += 1;
      continue;
    }

    if (LIST_ITEM.test(lines[i])) {
      const ordered = ORDERED_ITEM.test(lines[i]);
      const items: string[] = [];
      while (i < lines.length && LIST_ITEM.test(lines[i])) {
        items.push(stripListMarker(lines[i]));
        i += 1;
      }
      const List = ordered ? "ol" : "ul";
      blocks.push(
        <List
          key={block++}
          className={
            ordered
              ? `list-decimal space-y-1 pl-5 text-left ${blocks.length ? "mt-3" : ""}`
              : `list-disc space-y-1 pl-5 text-left ${blocks.length ? "mt-3" : ""}`
          }
        >
          {items.map((item, index) => (
            <li key={index}>{renderInline(item)}</li>
          ))}
        </List>,
      );
      continue;
    }

    const paragraph: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !LIST_ITEM.test(lines[i])
    ) {
      paragraph.push(lines[i].replace(/^#{1,6}\s+/, "").replace(/^\*{3,}$/, ""));
      i += 1;
    }

    blocks.push(
      <p key={block++} className={blocks.length ? "mt-3" : undefined}>
        {paragraph.map((line, index) => (
          <span key={index}>
            {index > 0 ? <br /> : null}
            {renderInline(line)}
          </span>
        ))}
      </p>,
    );
  }

  return blocks;
}
