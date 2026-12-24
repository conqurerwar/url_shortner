//import { Button } from "@base-ui/react/button"
import { Link, useNavigate } from "react-router-dom"
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "./ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
import { LinkIcon, LogOut } from "lucide-react"
import { UrlState } from "@/context"
import { logout } from "@/db/apiAuth"
import { BarLoader } from "react-spinners"
import { useState } from "react"
import Error from "@/components/error"

const Header = () => {
  const navigate = useNavigate()
  const { user, fetchUser } = UrlState();
  const [loading, setLoading] = useState(false);
  const [logoutError, setLogoutError] = useState(null);

  const handleLogout = async () => {
    setLoading(true);
    setLogoutError(null);

    try {
      await logout();
      await fetchUser();
      navigate("/");
    } catch (error) {
      setLogoutError(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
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
                  <AvatarImage src={user?.user_metadata?.profile_pic} className={"obj-contain"} />
                  <AvatarFallback>MB</AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuGroup>
                  <DropdownMenuLabel>{user?.user_metadata?.name}</DropdownMenuLabel>

                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem><Link to="/dashboard" className="flex"><LinkIcon className="mr-2 h-4 w-4" />My Links</Link></DropdownMenuItem>
                  <DropdownMenuItem
                    className='text-red-400'
                    disabled={loading}
                    onClick={handleLogout}
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Logout</span>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>)
          }
        </div>
      </nav>
      {loading && <BarLoader className="mb-4" width={"100%"} color="#36d7b7" />}
      {logoutError && <Error message={logoutError.message} />}
    </>
  )
}

export default Header
