'use client'

import { useActionState, useState } from 'react'

import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { savePostAction } from '@/lib/actions'
import type { Post } from '@/lib/types'

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

export default function PostForm({ post }: { post?: Post }) {
  const [state, action, pending] = useActionState(savePostAction.bind(null, post?.id ?? null), undefined)
  const [title, setTitle] = useState(post?.title ?? '')
  const [slug, setSlug] = useState(post?.slug ?? '')
  const [slugTouched, setSlugTouched] = useState(Boolean(post))
  const [cover, setCover] = useState(post?.cover ?? '/img/work/8.webp')
  const err = (k: string) => state?.fieldErrors?.[k]

  return (
    <form action={action} className='grid gap-6 xl:grid-cols-3'>
      <Card className='xl:col-span-2'>
        <CardHeader>
          <CardTitle>Post</CardTitle>
        </CardHeader>
        <CardContent className='grid gap-4'>
          <Field className='gap-2'>
            <FieldLabel htmlFor='title'>Title</FieldLabel>
            <Input
              id='title'
              name='title'
              value={title}
              onChange={e => {
                setTitle(e.target.value)
                if (!slugTouched) setSlug(slugify(e.target.value))
              }}
              aria-invalid={!!err('title')}
            />
            {err('title') && <FieldError>{err('title')}</FieldError>}
          </Field>
          <Field className='gap-2'>
            <FieldLabel htmlFor='slug'>URL slug</FieldLabel>
            <Input
              id='slug'
              name='slug'
              value={slug}
              onChange={e => {
                setSlugTouched(true)
                setSlug(e.target.value)
              }}
              aria-invalid={!!err('slug')}
            />
            <FieldDescription>Page address: /blog/{slug || '…'}</FieldDescription>
            {err('slug') && <FieldError>{err('slug')}</FieldError>}
          </Field>
          <Field className='gap-2'>
            <FieldLabel htmlFor='excerpt'>Summary</FieldLabel>
            <Textarea id='excerpt' name='excerpt' rows={2} defaultValue={post?.excerpt} aria-invalid={!!err('excerpt')} />
            <FieldDescription>Shown on the blog list and in search results.</FieldDescription>
            {err('excerpt') && <FieldError>{err('excerpt')}</FieldError>}
          </Field>
          <Field className='gap-2'>
            <FieldLabel htmlFor='body'>Text</FieldLabel>
            <Textarea id='body' name='body' rows={18} defaultValue={post?.body} className='font-mono text-sm' aria-invalid={!!err('body')} />
            <FieldDescription>Leave a blank line between paragraphs. Start a line with “## ” for a heading, “- ” for a list item. Wrap words in **double stars** for bold.</FieldDescription>
            {err('body') && <FieldError>{err('body')}</FieldError>}
          </Field>
        </CardContent>
      </Card>
      <div className='flex flex-col gap-6'>
        <Card>
          <CardHeader>
            <CardTitle>Details</CardTitle>
          </CardHeader>
          <CardContent className='grid gap-4'>
            <Field className='gap-2'>
              <FieldLabel htmlFor='tag'>Tag</FieldLabel>
              <Input id='tag' name='tag' placeholder='Video, 3D, Careers…' defaultValue={post?.tag} aria-invalid={!!err('tag')} />
              {err('tag') && <FieldError>{err('tag')}</FieldError>}
            </Field>
            <Field className='gap-2'>
              <FieldLabel htmlFor='cover'>Cover image</FieldLabel>
              <Input id='cover' name='cover' value={cover} onChange={e => setCover(e.target.value)} aria-invalid={!!err('cover')} />
              <FieldDescription>A path in /public (like /img/work/8.webp) or a full URL.</FieldDescription>
              {cover && <img src={cover} alt='' className='aspect-video w-full rounded-md border object-cover' />}
            </Field>
            <Field orientation='horizontal' className='gap-2'>
              <Checkbox id='published' name='published' defaultChecked={post?.published ?? true} />
              <FieldLabel htmlFor='published'>Published</FieldLabel>
            </Field>
          </CardContent>
        </Card>
        {state?.error && <p className='text-destructive text-sm'>{state.error}</p>}
        <div className='flex gap-3'>
          <Button type='submit' disabled={pending} className='flex-1'>
            {pending ? 'Saving…' : post ? 'Save changes' : 'Publish post'}
          </Button>
          <Button variant='outline' render={<Link href='/admin/blog' />} nativeButton={false}>
            Cancel
          </Button>
        </div>
      </div>
    </form>
  )
}
