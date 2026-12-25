'use client'

import { useActionState, useState } from 'react'

import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { saveCourseAction } from '@/lib/actions'
import { CATEGORIES, FORMATS, LEVELS, type Course } from '@/lib/types'
import { cn } from '@/lib/utils'
import { selectClass } from '@/views/admin/format'

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

export default function CourseForm({ course }: { course?: Course }) {
  const [state, action, pending] = useActionState(saveCourseAction.bind(null, course?.slug ?? null), undefined)
  const [title, setTitle] = useState(course?.title ?? '')
  const [slug, setSlug] = useState(course?.slug ?? '')
  const [slugTouched, setSlugTouched] = useState(Boolean(course))
  const [image, setImage] = useState(course?.image ?? '/img/student.webp')
  const err = (k: string) => state?.fieldErrors?.[k]

  return (
    <form action={action} className='grid gap-6 xl:grid-cols-3'>
      <div className='flex flex-col gap-6 xl:col-span-2'>
        <Card>
          <CardHeader>
            <CardTitle>Basics</CardTitle>
          </CardHeader>
          <CardContent className='grid gap-4 sm:grid-cols-2'>
            <Field className='gap-2 sm:col-span-2'>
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
            <Field className='gap-2 sm:col-span-2'>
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
              <FieldDescription>Page address: /courses/{slug || '…'}</FieldDescription>
              {err('slug') && <FieldError>{err('slug')}</FieldError>}
            </Field>
            <Field className='gap-2 sm:col-span-2'>
              <FieldLabel htmlFor='summary'>One-line summary</FieldLabel>
              <Input id='summary' name='summary' defaultValue={course?.summary} aria-invalid={!!err('summary')} />
              {err('summary') && <FieldError>{err('summary')}</FieldError>}
            </Field>
            <Field className='gap-2 sm:col-span-2'>
              <FieldLabel htmlFor='description'>Description</FieldLabel>
              <Textarea id='description' name='description' rows={4} defaultValue={course?.description} />
            </Field>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Syllabus</CardTitle>
          </CardHeader>
          <CardContent className='grid gap-4 sm:grid-cols-2'>
            <Field className='gap-2'>
              <FieldLabel htmlFor='modules'>Modules</FieldLabel>
              <Textarea id='modules' name='modules' rows={12} defaultValue={course?.modules.join('\n')} />
              <FieldDescription>One per line, in order. Add details after a bar: Module title | topic; topic; topic</FieldDescription>
            </Field>
            <Field className='gap-2'>
              <FieldLabel htmlFor='outcomes'>What learners leave with</FieldLabel>
              <Textarea id='outcomes' name='outcomes' rows={12} defaultValue={course?.outcomes.join('\n')} />
              <FieldDescription>One per line.</FieldDescription>
            </Field>
            {(
              [
                ['audience', 'Who it is for', course?.audience],
                ['tools', 'Tools used', course?.tools],
                ['requirements', 'What learners need', course?.requirements]
              ] as const
            ).map(([name, label, value]) => (
              <Field key={name} className='gap-2'>
                <FieldLabel htmlFor={name}>{label}</FieldLabel>
                <Textarea id={name} name={name} rows={4} defaultValue={value?.join('\n')} />
                <FieldDescription>One per line.</FieldDescription>
              </Field>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className='flex flex-col gap-6'>
        <Card>
          <CardHeader>
            <CardTitle>Details</CardTitle>
          </CardHeader>
          <CardContent className='grid gap-4'>
            {(
              [
                ['category', 'Category', CATEGORIES, course?.category],
                ['level', 'Level', LEVELS, course?.level],
                ['format', 'Format', FORMATS, course?.format]
              ] as const
            ).map(([name, label, options, value]) => (
              <Field key={name} className='gap-2'>
                <FieldLabel htmlFor={name}>{label}</FieldLabel>
                <select id={name} name={name} defaultValue={value} className={cn(selectClass, 'w-full')}>
                  {options.map(o => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </Field>
            ))}
            <div className='grid grid-cols-2 gap-4'>
              <Field className='gap-2'>
                <FieldLabel htmlFor='weeks'>Weeks</FieldLabel>
                <Input id='weeks' name='weeks' type='number' min={1} max={52} defaultValue={course?.weeks ?? 4} />
              </Field>
              <Field className='gap-2'>
                <FieldLabel htmlFor='hoursPerWeek'>Hours / week</FieldLabel>
                <Input id='hoursPerWeek' name='hoursPerWeek' type='number' min={1} max={60} defaultValue={course?.hoursPerWeek ?? 6} />
              </Field>
            </div>
            <Field className='gap-2'>
              <FieldLabel htmlFor='badge'>Badge (optional)</FieldLabel>
              <Input id='badge' name='badge' placeholder='New, Most popular…' defaultValue={course?.badge} />
            </Field>
            <Field className='gap-2'>
              <FieldLabel htmlFor='image'>Share image</FieldLabel>
              <Input id='image' name='image' value={image} onChange={e => setImage(e.target.value)} aria-invalid={!!err('image')} />
              <FieldDescription>Shown when the course link is shared, not on the site. A path in /public or a full URL.</FieldDescription>
              { }
              {image && <img src={image} alt='' className='aspect-video w-full rounded-md border object-cover' />}
            </Field>
            <Field orientation='horizontal' className='gap-2'>
              <Checkbox id='featured' name='featured' defaultChecked={course?.featured} />
              <FieldLabel htmlFor='featured'>Feature on the home page</FieldLabel>
            </Field>
            <Field orientation='horizontal' className='gap-2'>
              <Checkbox id='published' name='published' defaultChecked={course?.published ?? true} />
              <FieldLabel htmlFor='published'>Published</FieldLabel>
            </Field>
          </CardContent>
        </Card>

        {state?.error && <p className='text-destructive text-sm'>{state.error}</p>}
        <div className='flex gap-3'>
          <Button type='submit' disabled={pending} className='flex-1'>
            {pending ? 'Saving…' : course ? 'Save changes' : 'Create course'}
          </Button>
          <Button variant='outline' render={<Link href='/admin/courses' />} nativeButton={false}>
            Cancel
          </Button>
        </div>
      </div>
    </form>
  )
}
