// Third-party Imports
import { GlobeIcon, LogOutIcon } from 'lucide-react'

// Component Imports
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'

// Action Imports
import { logout } from '@/lib/auth-actions'

const ProfileDropdown = ({ email }: { email: string }) => {
  const initials = email.slice(0, 2).toUpperCase()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant='ghost' size='icon' className='relative rounded-full hover:bg-transparent' />}
      >
        <Avatar>
          <AvatarFallback className='bg-[#fdbd4b] font-semibold text-black'>{initials}</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end' className='w-60'>
        <DropdownMenuGroup>
          <DropdownMenuLabel className='flex flex-col items-start px-2 py-2.5 font-normal'>
            <span className='text-foreground text-base font-semibold'>Academy admin</span>
            <span className='text-muted-foreground max-w-full truncate text-sm'>{email}</span>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem render={<a href='/' target='_blank' rel='noopener' />}>
            <GlobeIcon />
            <span>View public site</span>
          </DropdownMenuItem>
          <DropdownMenuItem variant='destructive' onClick={() => logout()}>
            <LogOutIcon />
            <span>Sign out</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default ProfileDropdown
