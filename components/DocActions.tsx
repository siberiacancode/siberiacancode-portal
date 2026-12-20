'use client';
import { Popover, PopoverContent, PopoverTrigger } from 'fumadocs-ui/components/ui/popover';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  FileText,
  Link2,
  MessageSquareText
} from 'lucide-react';
import { useEffect, useState } from 'react';

import { absoluteUrl, directoryUrl } from '@/lib/site';

import { ChatgptIcon } from './icons/ChatgptIcon';
import { ClaudeIcon } from './icons/ClaudeIcon';
import { SciraIcon } from './icons/SciraIcon';
import { V0Icon } from './icons/V0Icon';

const assistants = [
  { name: 'ChatGPT', url: 'https://chatgpt.com/', Icon: ChatgptIcon },
  { name: 'Claude', url: 'https://claude.ai/new', Icon: ClaudeIcon },
  { name: 'v0', url: 'https://v0.dev/', Icon: V0Icon },
  { name: 'Scira', url: 'https://scira.ai/', Icon: SciraIcon }
];

interface DocActionsProps {
  markdown: string;
  next?: string;
  path: string;
  previous?: string;
  title: string;
}

export function DocActions({ title, path, markdown, previous, next }: DocActionsProps) {
  const [open, setOpen] = useState(false);
  const [feedback, setFeedback] = useState('');
  const file = `/markdown${path}.md`;
  const link = absoluteUrl(directoryUrl(path));
  const prompt = `Read the SiberiaCanCode documentation for “${title}” at ${absoluteUrl(file)}. Summarize the key points and show a small example based on this page. Be ready for follow-up questions. If you cannot access the page, ask me to paste the Markdown.`;
  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(setFeedback, 2000, '');
    return () => clearTimeout(timer);
  }, [feedback]);
  async function copy(text: string, message: string) {
    setOpen(false);
    try {
      await navigator.clipboard.writeText(text);
      setFeedback(message);
    } catch {
      setFeedback('Copy failed');
    }
  }
  return (
    <div className='doc-actions'>
      <div className='action-group'>
        <button
          title='Copy page as Markdown'
          type='button'
          onClick={() => copy(markdown, 'Copied')}
        >
          {feedback && feedback !== 'Copy failed' ? <Check /> : <Copy />}
          <span aria-live='polite'>{feedback || 'Copy page'}</span>
        </button>
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger aria-label='More page actions'>
            <ChevronDown />
          </PopoverTrigger>
          <PopoverContent
            align='end'
            aria-label='Page actions'
            className='page-actions-menu'
            collisionPadding={10}
            sideOffset={7}
          >
            <button onClick={() => copy(link, 'Link copied')}>
              <Link2 />
              Copy link
            </button>
            <button onClick={() => copy(prompt, 'Prompt copied')}>
              <MessageSquareText />
              Copy prompt
            </button>
            <a href={file} rel='noopener noreferrer' target='_blank' onClick={() => setOpen(false)}>
              <FileText />
              View as Markdown
              <ArrowUpRight />
            </a>
            <hr />
            {assistants.map(({ name, url, Icon }) => (
              <a
                key={name}
                href={`${url}?q=${encodeURIComponent(prompt)}`}
                rel='noopener noreferrer'
                target='_blank'
                onClick={() => setOpen(false)}
              >
                <Icon aria-hidden='true' />
                Open in {name}
                <ArrowUpRight />
              </a>
            ))}
          </PopoverContent>
        </Popover>
      </div>
      {(previous || next) && (
        <div className='action-group'>
          {previous && (
            <a aria-label='Previous page' href={directoryUrl(previous)}>
              <ChevronLeft />
            </a>
          )}
          {next && (
            <a aria-label='Next page' href={directoryUrl(next)}>
              <ChevronRight />
            </a>
          )}
        </div>
      )}
    </div>
  );
}
