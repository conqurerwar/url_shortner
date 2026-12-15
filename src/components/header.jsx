//import { Button } from "@base-ui/react/button"
import { Link, useNavigate } from "react-router-dom"
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "./ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
import { LinkIcon, LogOut } from "lucide-react"

const Header = () => {
  const navigate = useNavigate()
  const user = false

  return (
    <nav className="py-4 flex justify-between items-center">
      <Link to='/'>
        <img src="/logo_1.png" alt="trimer logo" className="h-16" />
      </Link>
      <div>
        {!user ? (
          <Button onClick={() => navigate('/auth')}>Login</Button>)
          : (<DropdownMenu>
            <DropdownMenuTrigger className='w-10 rounded-full overflow-hidden'>
              <Avatar>
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback>MB</AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuGroup>
                <DropdownMenuLabel>Manas Bhardwaj</DropdownMenuLabel>
                
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem><LinkIcon className="mr-2 h-4 w-4" />My Links</DropdownMenuItem>
                <DropdownMenuItem className='text-red-400'><LogOut className="mr-2 h-4 w-4" /><span>Logout</span></DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>)
        }
      </div>
    </nav>
  )
}

export default Header
