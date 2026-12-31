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
import { useIntl } from 'react-intl';

import { absoluteUrl, directoryUrl } from '@/lib/site';

import { IconButton } from './Button';
import { ChatGPTIcon } from './icons/ChatGPTIcon';
import { ClaudeIcon } from './icons/ClaudeIcon';
import { SciraIcon } from './icons/SciraIcon';
import { V0Icon } from './icons/V0Icon';

const assistants = [
  { name: 'ChatGPT', url: 'https://chatgpt.com/', Icon: ChatGPTIcon },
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
  const intl = useIntl();
  const [open, setOpen] = useState(false);
  const copyFailed = intl.formatMessage({ id: 'docs.failed' });
  const [feedback, setFeedback] = useState('');
  const file = `/markdown${path}.md`;
  const link = absoluteUrl(directoryUrl(path));
  const prompt = intl.formatMessage({ id: 'docs.prompt' }, { title, url: absoluteUrl(file) });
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
      setFeedback(copyFailed);
    }
  }
  return (
    <div className='doc-actions'>
      <div className='action-group'>
        <button
          title={intl.formatMessage({ id: 'docs.copyMarkdown' })}
          type='button'
          onClick={() => copy(markdown, intl.formatMessage({ id: 'action.copied' }))}
        >
          {feedback && feedback !== copyFailed ? <Check /> : <Copy />}
          <span aria-live='polite'>{feedback || intl.formatMessage({ id: 'docs.copyPage' })}</span>
        </button>
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger aria-label={intl.formatMessage({ id: 'docs.moreActions' })}>
            <ChevronDown />
          </PopoverTrigger>
          <PopoverContent
            align='end'
            aria-label={intl.formatMessage({ id: 'docs.actions' })}
            className='page-actions-menu'
            collisionPadding={10}
            sideOffset={7}
          >
            <button onClick={() => copy(link, intl.formatMessage({ id: 'docs.linkCopied' }))}>
              <Link2 />
              {intl.formatMessage({ id: 'docs.copyLink' })}
            </button>
            <button onClick={() => copy(prompt, intl.formatMessage({ id: 'docs.promptCopied' }))}>
              <MessageSquareText />
              {intl.formatMessage({ id: 'docs.copyPrompt' })}
            </button>
            <a href={file} rel='noopener noreferrer' target='_blank' onClick={() => setOpen(false)}>
              <FileText />
              {intl.formatMessage({ id: 'docs.viewMarkdown' })}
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
                {intl.formatMessage({ id: 'docs.openIn' }, { name })}
                <ArrowUpRight />
              </a>
            ))}
          </PopoverContent>
        </Popover>
      </div>
      {(previous || next) && (
        <div className='action-group'>
          {previous && (
            <IconButton
              aria-label={intl.formatMessage({ id: 'docs.previous' })}
              href={directoryUrl(previous)}
            >
              <ChevronLeft />
            </IconButton>
          )}
          {next && (
            <IconButton
              aria-label={intl.formatMessage({ id: 'docs.next' })}
              href={directoryUrl(next)}
            >
              <ChevronRight />
            </IconButton>
          )}
        </div>
      )}
    </div>
  );
}
